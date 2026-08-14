import type { Clip, MediaItem, Project, Track } from "@openreel/core";

const MAX_AUTO_IMPORT_VIDEO_RESULTS = 12;
const DEFAULT_DURATION = 5;
const ROSONG_TRACK_ID = "rosong-video-track";

export interface RosongVideoResult {
  versionId?: string;
  recordKey?: string;
  projectId?: string;
  provider?: string;
  episode?: string;
  segment?: string;
  taskStatus?: string;
  videoUrl?: string;
  watermarkUrl?: string;
  duration?: string | number;
  aspectRatio?: string;
  resolution?: string;
  isCurrent?: boolean;
  isPreserved?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface RosongEditDraft {
  id: string;
  projectId?: string;
  name?: string;
  timeline?: Record<string, unknown>;
  sourceRefs?: Record<string, unknown>;
  revision?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface RosongEditExport {
  id: string;
  projectId?: string;
  draftId?: string;
  status?: string;
  outputUrl?: string;
  errorMessage?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RosongEditBridge {
  storyboardItems: unknown[];
  assets: unknown[];
  videoResults: RosongVideoResult[];
}

interface ApiResponse<T> {
  code?: number;
  message?: string;
  data?: T;
}

interface RosongDraftPayload {
  name: string;
  timeline: {
    openreelProject: SerializedOpenReelProject;
    tracks: Project["timeline"]["tracks"];
    duration: number;
  };
  sourceRefs: Record<string, unknown>;
  baseRevision?: number;
}

type SerializedMediaItem = Omit<MediaItem, "blob" | "fileHandle" | "waveformData"> & {
  blob: null;
  fileHandle: null;
  waveformData: null;
};

type SerializedOpenReelProject = Omit<Project, "mediaLibrary"> & {
  mediaLibrary: {
    items: SerializedMediaItem[];
  };
};

let activeDraft: RosongEditDraft | null = null;

function clean(value: unknown): string {
  return String(value ?? "").trim();
}

function createId(prefix: string, seed = ""): string {
  const normalizedSeed = clean(seed)
    .replace(/[^a-z0-9_-]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
  if (normalizedSeed) return `${prefix}-${normalizedSeed}`;
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function absoluteUrl(url = ""): string {
  const normalized = clean(url);
  if (!normalized) return "";
  return new URL(normalized, window.location.origin).toString();
}

function parseDuration(value: unknown): number {
  const parsed = Number.parseFloat(clean(value).replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_DURATION;
}

function parseResolution(value: unknown, aspectRatio?: string): { width: number; height: number } {
  const match = clean(value).match(/(\d{2,5})\s*[xX*×]\s*(\d{2,5})/);
  if (match) {
    return {
      width: Number(match[1]) || 1920,
      height: Number(match[2]) || 1080,
    };
  }

  const ratio = clean(aspectRatio);
  if (/9\s*:\s*16/.test(ratio)) return { width: 1080, height: 1920 };
  if (/1\s*:\s*1/.test(ratio)) return { width: 1080, height: 1080 };
  return { width: 1920, height: 1080 };
}

async function requestJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  const payload = (await response.json().catch(() => ({}))) as ApiResponse<T>;
  if (!response.ok || Number(payload.code ?? 0) !== 0) {
    throw new Error(clean(payload.message) || `Rosong API failed (${response.status})`);
  }
  return payload.data as T;
}

export function getRosongProjectIdFromLocation(): string {
  return clean(new URLSearchParams(window.location.search).get("projectId"));
}

export function setActiveRosongDraft(draft: RosongEditDraft | null): void {
  activeDraft = draft;
}

export function getActiveRosongDraft(): RosongEditDraft | null {
  return activeDraft;
}

export async function getRosongEditBridge(projectId: string): Promise<RosongEditBridge> {
  return requestJson<RosongEditBridge>(`/api/projects/${encodeURIComponent(projectId)}/edit/bridge`);
}

export async function listRosongEditDrafts(projectId: string): Promise<RosongEditDraft[]> {
  const data = await requestJson<{ items?: RosongEditDraft[] }>(
    `/api/projects/${encodeURIComponent(projectId)}/edit/drafts`,
  );
  return Array.isArray(data?.items) ? data.items : [];
}

export async function createRosongEditDraft(
  projectId: string,
  payload: RosongDraftPayload,
): Promise<RosongEditDraft> {
  const data = await requestJson<{ draft?: RosongEditDraft }>(
    `/api/projects/${encodeURIComponent(projectId)}/edit/drafts`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
  if (!data?.draft) throw new Error("Rosong draft response is empty");
  activeDraft = data.draft;
  return data.draft;
}

export async function saveRosongEditDraft(
  projectId: string,
  draftId: string,
  payload: RosongDraftPayload,
): Promise<RosongEditDraft> {
  const data = await requestJson<{ draft?: RosongEditDraft }>(
    `/api/projects/${encodeURIComponent(projectId)}/edit/drafts/${encodeURIComponent(draftId)}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    },
  );
  if (!data?.draft) throw new Error("Rosong draft response is empty");
  activeDraft = data.draft;
  return data.draft;
}

export async function createRosongEditExport(
  projectId: string,
  draftId: string,
): Promise<RosongEditExport> {
  const data = await requestJson<{ item?: RosongEditExport }>(
    `/api/projects/${encodeURIComponent(projectId)}/edit/exports`,
    {
      method: "POST",
      body: JSON.stringify({
        draftId,
        status: "queued",
      }),
    },
  );
  if (!data?.item) throw new Error("Rosong export response is empty");
  return data.item;
}

function mediaNameFromVideo(video: RosongVideoResult, index: number): string {
  return (
    clean(video.episode) ||
    clean(video.segment) ||
    clean(video.recordKey) ||
    clean(video.versionId) ||
    `Rosong video ${index + 1}`
  );
}

async function fetchMediaBlob(url: string): Promise<Blob> {
  const response = await fetch(url, { credentials: "include" });
  if (!response.ok) {
    throw new Error(`Load media failed (${response.status})`);
  }
  return response.blob();
}

async function mediaItemFromVideo(
  video: RosongVideoResult,
  index: number,
): Promise<MediaItem | null> {
  const sourceUrl = absoluteUrl(video.videoUrl || video.watermarkUrl);
  if (!sourceUrl) return null;

  const duration = parseDuration(video.duration);
  const resolution = parseResolution(video.resolution, video.aspectRatio);
  const id = createId("rosong-media", clean(video.versionId) || clean(video.recordKey) || String(index));
  const blob = await fetchMediaBlob(sourceUrl);

  return {
    id,
    name: mediaNameFromVideo(video, index),
    type: "video",
    fileHandle: null,
    blob,
    metadata: {
      duration,
      width: resolution.width,
      height: resolution.height,
      frameRate: 30,
      codec: "h264",
      sampleRate: 48000,
      channels: 2,
      fileSize: blob.size,
    },
    thumbnailUrl: null,
    waveformData: null,
    originalUrl: sourceUrl,
  };
}

function createClipForMedia(item: MediaItem, video: RosongVideoResult, index: number, startTime: number): Clip {
  const duration = item.metadata.duration || DEFAULT_DURATION;
  return {
    id: createId("rosong-clip", clean(video.versionId) || clean(video.recordKey) || item.id),
    mediaId: item.id,
    trackId: ROSONG_TRACK_ID,
    startTime,
    duration,
    inPoint: 0,
    outPoint: duration,
    effects: [],
    audioEffects: [],
    transform: {
      position: { x: 0, y: 0 },
      scale: { x: 1, y: 1 },
      rotation: 0,
      anchor: { x: 0.5, y: 0.5 },
      opacity: 1,
      fitMode: "contain",
    },
    volume: 1,
    keyframes: [],
    metadata: {
      rosongRecordKey: video.recordKey || "",
      rosongVersionId: video.versionId || "",
      rosongProvider: video.provider || "",
      sourceIndex: index,
    },
  };
}

function emptyTrack(clips: Clip[] = []): Track {
  return {
    id: ROSONG_TRACK_ID,
    type: "video",
    name: "Rosong 生成视频",
    clips,
    transitions: [],
    locked: false,
    hidden: false,
    muted: false,
    solo: false,
  };
}

function createEmptyRosongProject(projectId: string, name = "Rosong 剪辑草稿"): Project {
  const now = Date.now();
  return {
    id: createId("rosong-openreel-project", projectId),
    name,
    createdAt: now,
    modifiedAt: now,
    settings: {
      width: 1920,
      height: 1080,
      frameRate: 30,
      sampleRate: 48000,
      channels: 2,
    },
    mediaLibrary: { items: [] },
    timeline: {
      tracks: [emptyTrack()],
      subtitles: [],
      duration: 0,
      markers: [],
    },
  };
}

function serializeProject(project: Project): SerializedOpenReelProject {
  return {
    ...project,
    mediaLibrary: {
      items: project.mediaLibrary.items.map((item) => ({
        ...item,
        blob: null,
        fileHandle: null,
        waveformData: null,
      })),
    },
  };
}

async function hydrateSerializedProject(project: SerializedOpenReelProject): Promise<Project> {
  const items = await Promise.all(
    (project.mediaLibrary?.items || []).map(async (item) => {
      const sourceUrl = absoluteUrl(item.originalUrl || "");
      if (!sourceUrl) return { ...item, blob: null, fileHandle: null, waveformData: null };
      try {
        const blob = await fetchMediaBlob(sourceUrl);
        return {
          ...item,
          blob,
          fileHandle: null,
          waveformData: null,
          metadata: {
            ...item.metadata,
            fileSize: blob.size || item.metadata?.fileSize || 0,
          },
        };
      } catch {
        return {
          ...item,
          blob: null,
          fileHandle: null,
          waveformData: null,
          isPlaceholder: true,
        };
      }
    }),
  );

  return {
    ...project,
    mediaLibrary: { items },
  };
}

function getDraftOpenReelProject(draft: RosongEditDraft | null): SerializedOpenReelProject | null {
  const project = draft?.timeline?.openreelProject;
  return project && typeof project === "object" ? (project as SerializedOpenReelProject) : null;
}

function pickDraft(drafts: RosongEditDraft[]): RosongEditDraft | null {
  return (
    drafts.find((draft) => Boolean(getDraftOpenReelProject(draft))) ||
    drafts[0] ||
    null
  );
}

export async function buildOpenReelProjectFromRosong(
  projectId: string,
  bridge: RosongEditBridge,
  drafts: RosongEditDraft[],
): Promise<Project> {
  const draft = pickDraft(drafts);
  activeDraft = draft;

  const savedProject = getDraftOpenReelProject(draft);
  if (savedProject) {
    return hydrateSerializedProject(savedProject);
  }

  const project = createEmptyRosongProject(projectId, draft?.name || "Rosong 剪辑草稿");
  const usableVideos = (bridge.videoResults || [])
    .filter((video) => clean(video.videoUrl || video.watermarkUrl))
    .slice(0, MAX_AUTO_IMPORT_VIDEO_RESULTS);

  const mediaItems = (await Promise.all(
    usableVideos.map((video, index) => mediaItemFromVideo(video, index).catch(() => null)),
  )).filter(Boolean) as MediaItem[];

  let cursor = 0;
  const clips = mediaItems.map((item, index) => {
    const clip = createClipForMedia(item, usableVideos[index], index, cursor);
    cursor += clip.duration;
    return clip;
  });

  return {
    ...project,
    mediaLibrary: { items: mediaItems },
    timeline: {
      tracks: [emptyTrack(clips)],
      subtitles: [],
      duration: cursor,
      markers: [],
    },
  };
}

function sourceRefsFromProject(project: Project): Record<string, unknown> {
  const recordKeys = new Set<string>();
  const versionIds = new Set<string>();

  for (const track of project.timeline.tracks || []) {
    for (const clip of track.clips || []) {
      const metadata = clip.metadata || {};
      const recordKey = clean(metadata.rosongRecordKey);
      const versionId = clean(metadata.rosongVersionId);
      if (recordKey) recordKeys.add(recordKey);
      if (versionId) versionIds.add(versionId);
    }
  }

  return {
    openreel: true,
    recordKeys: [...recordKeys],
    versionIds: [...versionIds],
    mediaItems: project.mediaLibrary.items.map((item) => ({
      id: item.id,
      name: item.name,
      type: item.type,
      originalUrl: item.originalUrl || "",
    })),
  };
}

function draftPayloadFromProject(project: Project): RosongDraftPayload {
  return {
    name: project.name || "Rosong 剪辑草稿",
    timeline: {
      openreelProject: serializeProject(project),
      tracks: project.timeline.tracks,
      duration: project.timeline.duration,
    },
    sourceRefs: sourceRefsFromProject(project),
    baseRevision: activeDraft?.revision,
  };
}

export async function saveRosongDraft(projectId: string, project: Project): Promise<RosongEditDraft> {
  const payload = draftPayloadFromProject(project);
  if (activeDraft?.id) {
    return saveRosongEditDraft(projectId, activeDraft.id, payload);
  }
  return createRosongEditDraft(projectId, payload);
}

export async function createRosongExportRecord(
  projectId: string,
  project: Project,
): Promise<RosongEditExport> {
  const draft = await saveRosongDraft(projectId, project);
  return createRosongEditExport(projectId, draft.id);
}
