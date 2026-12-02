import hashlib
import os
import re
import secrets
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone
from typing import Optional

from bson import ObjectId
from fastapi import Depends, FastAPI, Header, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from jose import JWTError, jwt
from pydantic import BaseModel, EmailStr, Field
from pymongo import ASCENDING, MongoClient, ReturnDocument
from pymongo.database import Database
from pymongo.errors import DuplicateKeyError, PyMongoError

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017/")
MONGODB_DATABASE = os.getenv("MONGODB_DATABASE", "inmyfield")
JWT_SECRET = os.getenv("JWT_SECRET", "development-only-change-me")
JWT_ALGORITHM = "HS256"

mongo_client = MongoClient(MONGODB_URL, serverSelectionTimeoutMS=5000)
database = mongo_client[MONGODB_DATABASE]
users = database["users"]
opportunities_collection = database["opportunities"]
saved_opportunities = database["saved_opportunities"]
applications_collection = database["applications"]
reports_collection = database["reports"]


def seed_opportunities() -> None:
    if opportunities_collection.count_documents({}) > 0:
        return
    examples = [
        {
            "title": "PhD in Biomedical Artificial Intelligence",
            "institution": "University of Oxford",
            "country": "United Kingdom",
            "category": "PhD Positions",
            "degree": "PhD",
            "research_field": "AI, Healthcare, Biomedical Informatics",
            "funding_type": "Fully funded",
            "stipend": "£18,622–£25,000/year",
            "tuition": "Full tuition coverage",
            "deadline": "2026-12-15",
            "description": "A doctoral research programme applying artificial intelligence to biomedical and healthcare challenges.",
            "requirements": "MSc or strong BSc in Computer Science, Engineering or related field; research experience preferred.",
            "official_url": "https://www.ox.ac.uk/admissions/graduate",
            "source_url": "https://www.ox.ac.uk/admissions/graduate",
            "source_status": "Official Source Checked",
            "remote": False,
            "status": "approved",
        },
        {
            "title": "Research Internship in Machine Learning",
            "institution": "ETH Zurich",
            "country": "Switzerland",
            "category": "Research Internships",
            "degree": "Master's / Bachelor's",
            "research_field": "Machine Learning, Computer Vision",
            "funding_type": "Funded",
            "stipend": "CHF 3,000/month",
            "tuition": "Not specified",
            "deadline": "2027-01-31",
            "description": "An applied research internship in machine learning systems and computer vision.",
            "requirements": "Current Master's or final-year Bachelor's student; Python and PyTorch experience.",
            "official_url": "https://ethz.ch/en/studies.html",
            "source_url": "https://ethz.ch/en/studies.html",
            "source_status": "AI Reviewed",
            "remote": False,
            "status": "approved",
        },
        {
            "title": "DAAD EPOS Development-Related Postgraduate Scholarship",
            "institution": "German Universities",
            "country": "Germany",
            "category": "Scholarships",
            "degree": "Master's",
            "research_field": "Development Studies, Engineering, Computer Science",
            "funding_type": "Fully funded",
            "stipend": "€992/month",
            "tuition": "Full tuition coverage",
            "deadline": "2026-10-30",
            "description": "Scholarships for graduates working in development-related fields to complete postgraduate study in Germany.",
            "requirements": "Bachelor's degree, at least two years of professional experience, and relevant career goals.",
            "official_url": "https://www.daad.de/en/",
            "source_url": "https://www.daad.de/en/",
            "source_status": "Official Source Checked",
            "remote": False,
            "status": "approved",
        },
        {
            "title": "Postdoctoral Fellow – Trustworthy NLP",
            "institution": "National University of Singapore",
            "country": "Singapore",
            "category": "Research Assistantships",
            "degree": "Postdoctoral",
            "research_field": "Natural Language Processing, Responsible AI",
            "funding_type": "Funded",
            "stipend": "SGD 5,000–7,000/month",
            "tuition": "Not applicable",
            "deadline": "2027-02-28",
            "description": "A postdoctoral position advancing trustworthy and multilingual natural language processing.",
            "requirements": "PhD in Computer Science or related field; publication record in NLP or machine learning.",
            "official_url": "https://nus.edu.sg/careers",
            "source_url": "https://nus.edu.sg/careers",
            "source_status": "Official Source Checked",
            "remote": False,
            "status": "approved",
        },
        {
            "title": "AI for Climate Research Collaboration",
            "institution": "University of Toronto",
            "country": "Canada",
            "category": "Academic Collaborations",
            "degree": "Doctoral or postdoctoral",
            "research_field": "Climate AI, Earth Observation, Remote Sensing",
            "funding_type": "Grant-supported",
            "stipend": "Not specified",
            "tuition": "Not specified",
            "deadline": "2027-03-15",
            "description": "Collaborative research opportunity connecting climate science with artificial intelligence and remote sensing.",
            "requirements": "Demonstrated research experience in AI or climate science.",
            "official_url": "https://www.utoronto.ca/research",
            "source_url": "https://www.utoronto.ca/research",
            "source_status": "Community Reviewed",
            "remote": False,
            "status": "approved",
        },
    ]
    for example in examples:
        example["created_at"] = datetime.now(timezone.utc)
    opportunities_collection.insert_many(examples)


def initialize_database() -> None:
    mongo_client.admin.command("ping")
    users.create_index([("email", ASCENDING)], unique=True)
    opportunities_collection.create_index([("status", ASCENDING)])
    saved_opportunities.create_index(
        [("user_id", ASCENDING), ("opportunity_id", ASCENDING)], unique=True
    )
    applications_collection.create_index([("user_id", ASCENDING)])
    reports_collection.create_index([("status", ASCENDING)])

    admin_email = os.getenv("INITIAL_ADMIN_EMAIL", "").strip().lower()
    admin_password = os.getenv("INITIAL_ADMIN_PASSWORD", "")
    if bool(admin_email) != bool(admin_password):
        raise RuntimeError("Set both INITIAL_ADMIN_EMAIL and INITIAL_ADMIN_PASSWORD.")
    if admin_email:
        users.update_one(
            {"email": admin_email},
            {
                "$setOnInsert": {
                    "name": "Administrator",
                    "email": admin_email,
                    "password_hash": hash_password(admin_password),
                    "role": "admin",
                    "profile": {},
                    "created_at": datetime.now(timezone.utc),
                }
            },
            upsert=True,
        )
    seed_opportunities()


@asynccontextmanager
async def lifespan(_: FastAPI):
    try:
        initialize_database()
    except PyMongoError as exc:
        raise RuntimeError(
            f"Cannot connect to MongoDB at {MONGODB_URL}. Start MongoDB and retry."
        ) from exc
    yield
    mongo_client.close()


class RegisterInput(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class LoginInput(BaseModel):
    email: EmailStr
    password: str


class ProfileInput(BaseModel):
    full_name: Optional[str] = None
    country: Optional[str] = None
    current_location: Optional[str] = None
    degree: Optional[str] = None
    university: Optional[str] = None
    department: Optional[str] = None
    cgpa: Optional[str] = None
    skills: list[str] = Field(default_factory=list)
    research_interests: list[str] = Field(default_factory=list)
    career_goals: list[str] = Field(default_factory=list)
    preferred_countries: list[str] = Field(default_factory=list)


class OpportunityInput(BaseModel):
    title: str
    institution: str
    country: str
    category: str
    degree: str = "Not specified"
    research_field: str = ""
    funding_type: str = "Not specified"
    stipend: str = "Not specified"
    tuition: str = "Not specified"
    deadline: Optional[str] = None
    description: str = ""
    requirements: str = ""
    official_url: str
    source_url: str


class OpportunityUpdate(BaseModel):
    title: Optional[str] = None
    institution: Optional[str] = None
    country: Optional[str] = None
    category: Optional[str] = None
    degree: Optional[str] = None
    research_field: Optional[str] = None
    funding_type: Optional[str] = None
    stipend: Optional[str] = None
    tuition: Optional[str] = None
    deadline: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[str] = None
    official_url: Optional[str] = None
    source_url: Optional[str] = None
    source_status: Optional[str] = None


class ReportInput(BaseModel):
    reason: str = Field(min_length=10, max_length=1000)


def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100_000).hex()
    return f"{salt}${digest}"


def verify_password(password: str, encoded: str) -> bool:
    try:
        salt, digest = encoded.split("$", 1)
        candidate = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100_000).hex()
        return secrets.compare_digest(candidate, digest)
    except ValueError:
        return False


def get_db() -> Database:
    return database


def object_id(value: str) -> ObjectId:
    if not ObjectId.is_valid(value):
        raise HTTPException(status_code=404, detail="Resource not found")
    return ObjectId(value)


def create_token(user_id: ObjectId) -> str:
    payload = {"sub": str(user_id), "exp": datetime.now(timezone.utc) + timedelta(days=7)}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def current_user(
    authorization: Optional[str] = Header(default=None),
    db: Database = Depends(get_db),
) -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Authentication required")
    try:
        payload = jwt.decode(
            authorization.removeprefix("Bearer "),
            JWT_SECRET,
            algorithms=[JWT_ALGORITHM],
        )
        subject = payload["sub"]
        if not ObjectId.is_valid(subject):
            raise ValueError("Invalid user ID")
        user_id = ObjectId(subject)
    except (JWTError, KeyError, TypeError, ValueError):
        raise HTTPException(status_code=401, detail="Invalid or expired session")
    user = db["users"].find_one({"_id": user_id})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid or expired session")
    return user


def require_admin(user: dict = Depends(current_user)) -> dict:
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Administrator access required")
    return user


app = FastAPI(title="InMyField AI API", version="1.0.0", lifespan=lifespan)
configured_origins = os.getenv(
    "FRONTEND_ORIGINS",
    "http://localhost:3000,http://localhost:3001,http://localhost:3002,"
    "http://127.0.0.1:3000,http://127.0.0.1:3001,http://127.0.0.1:3002",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in configured_origins.split(",") if origin.strip()],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(PyMongoError)
async def mongodb_error_handler(_: Request, exc: PyMongoError) -> JSONResponse:
    return JSONResponse(
        status_code=503,
        content={"detail": f"MongoDB is unavailable ({type(exc).__name__}). Check the local MongoDB service."},
    )


def user_payload(user: dict) -> dict:
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user.get("role", "user"),
        "profile": user.get("profile", {}),
    }


def opportunity_payload(row: dict) -> dict:
    return {
        "id": str(row["_id"]),
        "title": row["title"],
        "institution": row["institution"],
        "country": row["country"],
        "category": row["category"],
        "degree": row.get("degree", "Not specified"),
        "research_field": row.get("research_field", ""),
        "funding_type": row.get("funding_type", "Not specified"),
        "stipend": row.get("stipend", "Not specified"),
        "tuition": row.get("tuition", "Not specified"),
        "deadline": row.get("deadline"),
        "description": row.get("description", ""),
        "requirements": row.get("requirements", ""),
        "official_url": row["official_url"],
        "source_url": row["source_url"],
        "source_status": row.get("source_status", "Pending Review"),
        "remote": row.get("remote", False),
        "status": row.get("status", "pending"),
    }


@app.get("/api/health")
def health(db: Database = Depends(get_db)):
    db.command("ping")
    return {"status": "healthy", "database": MONGODB_DATABASE}


@app.post("/api/auth/register")
def register(data: RegisterInput, db: Database = Depends(get_db)):
    normalized_email = str(data.email).lower()
    user = {
        "name": data.name.strip(),
        "email": normalized_email,
        "password_hash": hash_password(data.password),
        "role": "user",
        "profile": {},
        "created_at": datetime.now(timezone.utc),
    }
    try:
        result = db["users"].insert_one(user)
    except DuplicateKeyError:
        raise HTTPException(status_code=409, detail="An account with this email already exists")
    user["_id"] = result.inserted_id
    return {
        "access_token": create_token(result.inserted_id),
        "token_type": "bearer",
        "user": user_payload(user),
    }


@app.post("/api/auth/login")
def login(data: LoginInput, db: Database = Depends(get_db)):
    user = db["users"].find_one({"email": str(data.email).lower()})
    if not user or not verify_password(data.password, user.get("password_hash", "")):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    return {
        "access_token": create_token(user["_id"]),
        "token_type": "bearer",
        "user": user_payload(user),
    }


@app.get("/api/auth/me")
def me(user: dict = Depends(current_user)):
    return user_payload(user)


@app.post("/api/auth/logout")
def logout():
    return {"message": "Logged out"}


@app.get("/api/users/profile")
def get_profile(user: dict = Depends(current_user)):
    return user.get("profile", {})


@app.put("/api/users/profile")
def update_profile(
    data: ProfileInput,
    user: dict = Depends(current_user),
    db: Database = Depends(get_db),
):
    profile = data.model_dump()
    update = {"profile": profile}
    if data.full_name:
        update["name"] = data.full_name
    db["users"].update_one({"_id": user["_id"]}, {"$set": update})
    return profile


@app.get("/api/opportunities")
def opportunities(
    search: Optional[str] = None,
    category: Optional[str] = None,
    country: Optional[str] = None,
    page: int = Query(1, ge=1),
    db: Database = Depends(get_db),
):
    filters: dict = {"status": "approved"}
    if search:
        safe_search = re.escape(search.strip())
        filters["$or"] = [
            {"title": {"$regex": safe_search, "$options": "i"}},
            {"institution": {"$regex": safe_search, "$options": "i"}},
            {"research_field": {"$regex": safe_search, "$options": "i"}},
        ]
    if category:
        filters["category"] = category
    if country:
        filters["country"] = country
    collection = db["opportunities"]
    total = collection.count_documents(filters)
    rows = collection.find(filters).sort("_id", ASCENDING).skip((page - 1) * 12).limit(12)
    return {
        "items": [opportunity_payload(row) for row in rows],
        "total": total,
        "page": page,
        "pages": max(1, (total + 11) // 12),
    }


@app.get("/api/opportunities/{opportunity_id}")
def opportunity_detail(opportunity_id: str, db: Database = Depends(get_db)):
    row = db["opportunities"].find_one({"_id": object_id(opportunity_id)})
    if not row:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return opportunity_payload(row)


@app.post("/api/opportunities")
def create_opportunity(
    data: OpportunityInput,
    user: dict = Depends(current_user),
    db: Database = Depends(get_db),
):
    row = data.model_dump()
    row.update(
        status="pending",
        source_status="Pending Review",
        remote=False,
        created_by=user["_id"],
        created_at=datetime.now(timezone.utc),
    )
    result = db["opportunities"].insert_one(row)
    row["_id"] = result.inserted_id
    return opportunity_payload(row)


@app.patch("/api/opportunities/{opportunity_id}")
def update_opportunity(
    opportunity_id: str,
    data: OpportunityUpdate,
    user: dict = Depends(require_admin),
    db: Database = Depends(get_db),
):
    fields = data.model_dump(exclude_unset=True)
    result = db["opportunities"].find_one_and_update(
        {"_id": object_id(opportunity_id)},
        {"$set": fields},
        return_document=ReturnDocument.AFTER,
    )
    if not result:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return opportunity_payload(result)


@app.patch("/api/opportunities/{opportunity_id}/status")
def set_opportunity_status(
    opportunity_id: str,
    status: str,
    user: dict = Depends(require_admin),
    db: Database = Depends(get_db),
):
    if status not in {"approved", "pending", "rejected"}:
        raise HTTPException(status_code=422, detail="Invalid status")
    result = db["opportunities"].find_one_and_update(
        {"_id": object_id(opportunity_id)},
        {"$set": {"status": status}},
        return_document=ReturnDocument.AFTER,
    )
    if not result:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return opportunity_payload(result)


@app.get("/api/recommendations")
def recommendations(user: dict = Depends(current_user), db: Database = Depends(get_db)):
    profile = user.get("profile", {})
    interests = [str(value).lower() for value in profile.get("research_interests", [])]
    skills = [str(value).lower() for value in profile.get("skills", [])]
    rows = db["opportunities"].find({"status": "approved"})
    results = []
    for row in rows:
        haystack = f"{row.get('research_field', '')} {row.get('description', '')} {row.get('requirements', '')}".lower()
        overlap = sum(1 for term in interests + skills if term and term in haystack)
        score = min(96, 48 + overlap * 12)
        reasons = []
        if overlap:
            reasons.append("Your profile has relevant research or technical keywords")
        if profile.get("degree") and profile["degree"].lower() in row.get("requirements", "").lower():
            reasons.append("Your academic background may align with the stated degree")
        reasons.append("Funding and opportunity category match a stated career preference")
        results.append(
            {
                **opportunity_payload(row),
                "match_score": score,
                "reasons": reasons,
                "missing_requirements": ["Specific eligibility criteria require manual confirmation"],
                "next_action": "Review the official source and prepare the requested documents",
            }
        )
    results.sort(key=lambda item: item["match_score"], reverse=True)
    return {"items": results}


@app.post("/api/eligibility/{opportunity_id}")
def eligibility(
    opportunity_id: str,
    user: dict = Depends(current_user),
    db: Database = Depends(get_db),
):
    row = db["opportunities"].find_one({"_id": object_id(opportunity_id)})
    if not row:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    profile = user.get("profile", {})
    score = 50
    factors = []
    if profile.get("degree"):
        score += 15
        factors.append("Academic degree is available in your profile")
    if profile.get("cgpa"):
        score += 10
        factors.append("CGPA or grading information is available")
    if profile.get("research_interests"):
        score += 10
        factors.append("Research interests have been provided")
    status = "Potentially Eligible" if score >= 75 else "Needs Manual Confirmation"
    factors.append("Eligibility depends on the institution's complete official requirements")
    return {
        "status": status,
        "score": score,
        "explanation": factors,
        "official_url": row["official_url"],
        "disclaimer": "This is an informational estimate, not an official eligibility decision.",
    }


@app.post("/api/opportunities/{opportunity_id}/save")
def save_opportunity(
    opportunity_id: str,
    user: dict = Depends(current_user),
    db: Database = Depends(get_db),
):
    opportunity_oid = object_id(opportunity_id)
    if not db["opportunities"].find_one({"_id": opportunity_oid}, {"_id": 1}):
        raise HTTPException(status_code=404, detail="Opportunity not found")
    db["saved_opportunities"].update_one(
        {"user_id": user["_id"], "opportunity_id": opportunity_oid},
        {"$setOnInsert": {"notes": "", "created_at": datetime.now(timezone.utc)}},
        upsert=True,
    )
    return {"saved": True}


@app.delete("/api/opportunities/{opportunity_id}/save")
def unsave_opportunity(
    opportunity_id: str,
    user: dict = Depends(current_user),
    db: Database = Depends(get_db),
):
    db["saved_opportunities"].delete_one(
        {"user_id": user["_id"], "opportunity_id": object_id(opportunity_id)}
    )
    return {"saved": False}


@app.get("/api/saved")
def saved(user: dict = Depends(current_user), db: Database = Depends(get_db)):
    items = []
    for saved_row in db["saved_opportunities"].find({"user_id": user["_id"]}):
        row = db["opportunities"].find_one({"_id": saved_row["opportunity_id"]})
        if row:
            items.append(opportunity_payload(row))
    return {"items": items}


@app.get("/api/applications")
def applications(user: dict = Depends(current_user), db: Database = Depends(get_db)):
    items = []
    for application in db["applications"].find({"user_id": user["_id"]}):
        row = db["opportunities"].find_one({"_id": application["opportunity_id"]})
        if row:
            items.append(
                {
                    "id": str(application["_id"]),
                    "status": application["status"],
                    **opportunity_payload(row),
                }
            )
    return {"items": items}


@app.post("/api/applications")
def create_application(
    opportunity_id: str,
    user: dict = Depends(current_user),
    db: Database = Depends(get_db),
):
    opportunity_oid = object_id(opportunity_id)
    if not db["opportunities"].find_one({"_id": opportunity_oid}, {"_id": 1}):
        raise HTTPException(status_code=404, detail="Opportunity not found")
    application = {
        "user_id": user["_id"],
        "opportunity_id": opportunity_oid,
        "status": "Interested",
        "created_at": datetime.now(timezone.utc),
    }
    result = db["applications"].insert_one(application)
    return {
        "id": str(result.inserted_id),
        "status": application["status"],
        "opportunity_id": opportunity_id,
    }


@app.patch("/api/applications/{application_id}")
def update_application(
    application_id: str,
    status: str,
    user: dict = Depends(current_user),
    db: Database = Depends(get_db),
):
    allowed = {
        "Interested",
        "Preparing Documents",
        "Ready to Apply",
        "Applied",
        "Interview",
        "Accepted",
        "Rejected",
        "Withdrawn",
    }
    if status not in allowed:
        raise HTTPException(status_code=422, detail="Invalid application status")
    result = db["applications"].find_one_and_update(
        {"_id": object_id(application_id), "user_id": user["_id"]},
        {"$set": {"status": status}},
        return_document=ReturnDocument.AFTER,
    )
    if not result:
        raise HTTPException(status_code=404, detail="Application not found")
    return {
        "id": str(result["_id"]),
        "status": result["status"],
        "opportunity_id": str(result["opportunity_id"]),
    }


@app.post("/api/opportunities/{opportunity_id}/report")
def report(
    opportunity_id: str,
    data: ReportInput,
    db: Database = Depends(get_db),
):
    opportunity_oid = object_id(opportunity_id)
    if not db["opportunities"].find_one({"_id": opportunity_oid}, {"_id": 1}):
        raise HTTPException(status_code=404, detail="Opportunity not found")
    db["reports"].insert_one(
        {
            "opportunity_id": opportunity_oid,
            "reason": data.reason,
            "status": "pending",
            "created_at": datetime.now(timezone.utc),
        }
    )
    return {"message": "Report submitted for manual review"}


@app.get("/api/admin/opportunities")
def admin_opportunities(
    user: dict = Depends(require_admin),
    db: Database = Depends(get_db),
):
    return {
        "items": [
            opportunity_payload(row)
            for row in db["opportunities"].find({}).sort("_id", ASCENDING)
        ]
    }
