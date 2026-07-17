import { useQuery } from "@tanstack/react-query";
import { listProjects } from "@/features/projects/api/projectsApi";
import { mapProjectSummary } from "@/features/projects/mappers/projectMapper";
import { apiConfig } from "@/shared/api/config";
import { useMockRuntime } from "@/shared/api/mocks/runtime";
import { projects as placeholderProjects } from "@/shared/data/mockData";

export const projectKeys = {
  all: ["projects"] as const,
  detail: (projectId: string) => ["projects", projectId] as const,
  workflow: (projectId: string) => ["projects", projectId, "workflow"] as const,
};

export function useProjectsQuery() {
  const mockProjects = useMockRuntime((state) => state.projects);
  const query = useQuery({
    queryKey: projectKeys.all,
    queryFn: async () => (await listProjects()).map(mapProjectSummary),
    enabled: apiConfig.mode !== "mock",
    placeholderData: placeholderProjects,
  });
  if (apiConfig.mode === "mock") {
    return {
      ...query,
      data: mockProjects.map(mapProjectSummary),
      isError: false,
      isFetching: false,
      isLoading: false,
    };
  }
  return query;
}
