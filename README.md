# InMyField AI

A full-stack academic and professional opportunity intelligence application.

## Run locally

Backend:

```powershell
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app:app --reload --port 8000
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`. API documentation is available at `http://localhost:8000/docs`.

## MongoDB

The backend connects to the local MongoDB server at `mongodb://localhost:27017/` and stores application data in the `inmyfield` database by default. Override these with `MONGODB_URL` and `MONGODB_DATABASE` if needed.

Make sure MongoDB is running before starting FastAPI. The backend checks the MongoDB connection and creates the required indexes on startup. To create the first administrator, set both `INITIAL_ADMIN_EMAIL` and `INITIAL_ADMIN_PASSWORD` in the backend environment before startup. Ordinary users can register through the app.

## Environment variables

Frontend: `NEXT_PUBLIC_API_URL`

Backend: `MONGODB_URL`, `MONGODB_DATABASE`, `JWT_SECRET`, `FRONTEND_ORIGINS`, `INITIAL_ADMIN_EMAIL`, `INITIAL_ADMIN_PASSWORD`
