import { useEffect, useRef } from "react";
import { useProjectStore } from "../stores/project-store";
import { toast } from "../stores/notification-store";
import type { AppRoute } from "./use-router";
import {
  buildOpenReelProjectFromRosong,
  getRosongEditBridge,
  listRosongEditDrafts,
} from "../services/rosong-bridge";

export function useRosongProjectBridge(
  projectId: string | undefined,
  navigate: (route: AppRoute) => void,
): void {
  const loadProject = useProjectStore((state) => state.loadProject);
  const loadedProjectRef = useRef("");

  useEffect(() => {
    if (!projectId || loadedProjectRef.current === projectId) return;

    let cancelled = false;
    const currentProjectId = projectId;
    loadedProjectRef.current = currentProjectId;

    async function loadRosongProject() {
      try {
        const [bridge, drafts] = await Promise.all([
          getRosongEditBridge(currentProjectId),
          listRosongEditDrafts(currentProjectId),
        ]);
        if (cancelled) return;

        const project = await buildOpenReelProjectFromRosong(currentProjectId, bridge, drafts);
        if (cancelled) return;

        loadProject(project);
        navigate("editor");

        const importedCount = project.mediaLibrary.items.length;
        toast.success(
          "已连接 Rosong 项目",
          importedCount > 0
            ? `已载入 ${importedCount} 个生成视频素材`
            : "当前项目还没有可导入的生成视频",
        );
      } catch (error) {
        loadedProjectRef.current = "";
        toast.error(
          "连接 Rosong 项目失败",
          error instanceof Error ? error.message : "请检查登录状态和后端接口",
        );
      }
    }

    void loadRosongProject();

    return () => {
      cancelled = true;
    };
  }, [projectId, loadProject, navigate]);
}
