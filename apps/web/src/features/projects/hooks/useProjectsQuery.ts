import { useQuery } from "@tanstack/react-query";
import { listProjects } from "@/features/projects/api/projectsApi";
import { mapProjectSummary } from "@/features/projects/mappers/projectMapper";
import { projects as placeholderProjects } from "@/shared/data/mockData";

export const projectKeys = {
  all: ["projects"] as const,
  detail: (projectId: string) => ["projects", projectId] as const,
  workflow: (projectId: string) => ["projects", projectId, "workflow"] as const,
};

export function useProjectsQuery() {
  return useQuery({
    queryKey: projectKeys.all,
    queryFn: async () => (await listProjects()).map(mapProjectSummary),
    placeholderData: placeholderProjects,
  });
}
