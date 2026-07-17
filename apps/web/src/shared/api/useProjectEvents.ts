import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { apiConfig } from "@/shared/api/config";

export function useProjectEvents(projectId: string | undefined) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!projectId || apiConfig.mode !== "real") return;
    const source = new EventSource(`${apiConfig.baseUrl}/projects/${projectId}/events/stream`, {
      withCredentials: true,
    });
    source.onmessage = () => {
      void queryClient.invalidateQueries({ queryKey: ["projects", projectId] });
    };
    return () => source.close();
  }, [projectId, queryClient]);
}
