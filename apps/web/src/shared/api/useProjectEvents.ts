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
    const refreshSnapshot = (event?: Event) => {
      if (event instanceof MessageEvent && event.lastEventId) {
        try {
          sessionStorage.setItem(`shanhaiedu.events.${projectId}.last-id`, event.lastEventId);
        } catch {
          // The live connection remains usable when session storage is unavailable.
        }
      }
      void Promise.all([
        queryClient.invalidateQueries({ queryKey: ["projects", projectId] }),
        queryClient.invalidateQueries({ queryKey: ["tasks", projectId] }),
      ]);
    };
    source.onmessage = refreshSnapshot;
    source.onopen = () => refreshSnapshot();
    source.onerror = () => refreshSnapshot();
    source.addEventListener("task.updated", refreshSnapshot);
    source.addEventListener("node.updated", refreshSnapshot);
    return () => {
      source.removeEventListener("task.updated", refreshSnapshot);
      source.removeEventListener("node.updated", refreshSnapshot);
      source.close();
    };
  }, [projectId, queryClient]);
}
