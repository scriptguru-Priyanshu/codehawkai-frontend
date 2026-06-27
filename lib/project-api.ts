import { apiFetch } from "./api";
import type {
  AskResponse,
  DashboardResponse,
  InsightsResponse,
  MessagesResponse,
  ProjectResponse,
  ProjectsResponse,
} from "./types";

export function getDashboard() {
  return apiFetch<DashboardResponse>("/dashboard");
}

export function getProjects() {
  return apiFetch<ProjectsResponse>("/projects");
}

export function getProject(id: number | string) {
  return apiFetch<ProjectResponse>(`/projects/${id}`);
}

export function getProjectInsights(id: number | string) {
  return apiFetch<InsightsResponse>(`/projects/${id}/insights`);
}

export function getProjectMessages(id: number | string) {
  return apiFetch<MessagesResponse>(`/projects/${id}/messages`);
}

export function askProject(id: number | string, question: string) {
  return apiFetch<AskResponse>(`/projects/${id}/ask`, {
    method: "POST",
    body: JSON.stringify({ question }),
  });
}

export function refreshInsights(id: number | string) {
  return apiFetch<InsightsResponse>(`/projects/${id}/insights/refresh`, {
    method: "POST",
  });
}

export function uploadProject(name: string, file: File) {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("codebase", file);

  return apiFetch<ProjectResponse>("/projects/upload", {
    method: "POST",
    body: formData,
  });
}