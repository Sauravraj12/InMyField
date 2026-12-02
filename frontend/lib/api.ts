import axios from "axios";

export const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000" });

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("inmyfield_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export type Opportunity = {
  id: number | string; title: string; institution: string; country: string; category: string;
  degree: string; research_field: string; funding_type: string; stipend: string;
  tuition: string; deadline?: string; description: string; requirements: string;
  official_url: string; source_url: string; source_status: string;
  match_score?: number; reasons?: string[];
};
