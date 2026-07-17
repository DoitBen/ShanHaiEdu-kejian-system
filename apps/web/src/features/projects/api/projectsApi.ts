import type { components, paths } from "@/generated/api-schema";
import { apiRequest } from "@/shared/api/client";

export type ProjectDto = components["schemas"]["Project"];
type ProjectListEnvelope =
  paths["/projects"]["get"]["responses"][200]["content"]["application/json"];
type ProjectEnvelope =
  paths["/projects/{project_id}"]["get"]["responses"][200]["content"]["application/json"];
type CreateProjectRequest = components["schemas"]["CreateProjectRequest"];

export async function listProjects(): Promise<ProjectDto[]> {
  const response = await apiRequest<ProjectListEnvelope>("/projects?page[limit]=20");
  return response.data.items;
}

export async function getProject(projectId: string): Promise<ProjectDto> {
  const response = await apiRequest<ProjectEnvelope>(`/projects/${projectId}`);
  return response.data;
}

export async function createProject(input: CreateProjectRequest): Promise<ProjectDto> {
  const response = await apiRequest<ProjectEnvelope>("/projects", {
    method: "POST",
    body: input,
    idempotent: true,
  });
  return response.data;
}
