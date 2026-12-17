import type { VideoProject } from "@/data/portfolio";
import { getDriveImageUrl, getDrivePreviewUrl, getDriveViewUrl } from "@/lib/gdrive";

export interface YouTubeInfo {
  videoId: string;
  isShort: boolean;
  startSeconds?: number;
}

export interface ResolvedVideoMedia {
  sourceKind: "youtube" | "gdrive" | "none";
  isShort: boolean;
  embedUrl: string | null;
  externalUrl: string | null;
  thumbnailUrl: string | null;
  hasSeparatePreview: boolean;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function parseYouTubeTimestamp(value: string | null): number | undefined {
  if (!value) return undefined;
  const numericOnly = value.match(/^(\d+)s?$/i);
  if (numericOnly?.[1]) {
    return Number.parseInt(numericOnly[1], 10);
  }

  const hms = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
  if (!hms) return undefined;
  const hours = hms[1] ? Number.parseInt(hms[1], 10) : 0;
  const minutes = hms[2] ? Number.parseInt(hms[2], 10) : 0;
  const seconds = hms[3] ? Number.parseInt(hms[3], 10) : 0;
  const total = hours * 3600 + minutes * 60 + seconds;
  return total > 0 ? total : undefined;
}

/**
 * Extracts video ID and Shorts status from YouTube & YouTube Shorts URLs:
 * - https://www.youtube.com/shorts/VIDEO_ID
 * - https://youtube.com/shorts/VIDEO_ID?si=...
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 */
export function extractYouTubeInfo(input?: string): YouTubeInfo | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed || trimmed.includes("YOUR_YOUTUBE_")) {
    return null;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const startSeconds =
      parseYouTubeTimestamp(url.searchParams.get("start")) ??
      parseYouTubeTimestamp(url.searchParams.get("t"));

    if (host === "youtu.be") {
      const candidate = url.pathname.split("/").filter(Boolean)[0];
      if (candidate && YOUTUBE_ID_REGEX.test(candidate)) {
        return { videoId: candidate, isShort: false, startSeconds };
      }
      return null;
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const segments = url.pathname.split("/").filter(Boolean);

      if (segments[0] === "shorts" && segments[1] && YOUTUBE_ID_REGEX.test(segments[1])) {
        return { videoId: segments[1], isShort: true, startSeconds };
      }

      if (
        (segments[0] === "embed" || segments[0] === "live" || segments[0] === "v") &&
        segments[1] &&
        YOUTUBE_ID_REGEX.test(segments[1])
      ) {
        return { videoId: segments[1], isShort: false, startSeconds };
      }

      const watchId = url.searchParams.get("v");
      if (watchId && YOUTUBE_ID_REGEX.test(watchId)) {
        return { videoId: watchId, isShort: false, startSeconds };
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function getYouTubeEmbedUrl(info: YouTubeInfo): string {
  const params = new URLSearchParams({ rel: "0" });
  if (info.startSeconds && info.startSeconds > 0) {
    params.set("start", String(info.startSeconds));
  }
  return `https://www.youtube-nocookie.com/embed/${info.videoId}?${params.toString()}`;
}

export function getYouTubeExternalUrl(info: YouTubeInfo): string {
  return info.isShort
    ? `https://www.youtube.com/shorts/${info.videoId}`
    : `https://www.youtube.com/watch?v=${info.videoId}`;
}

export function getYouTubeThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

/**
 * Resolves either a Google Drive video (with optional previewDriveUrl) or a
 * YouTube / YouTube Shorts URL into embed, external, and thumbnail URLs.
 */
export function resolveVideoMedia(
  video: Pick<
    VideoProject,
    "videoUrl" | "driveUrl" | "previewDriveUrl" | "thumbnailUrl" | "aspect"
  >
): ResolvedVideoMedia {
  const primaryRaw = (video.videoUrl ?? video.driveUrl ?? "").trim();
  const previewRaw = (video.previewDriveUrl ?? "").trim();

  const primaryYt = extractYouTubeInfo(primaryRaw);
  const previewYt = extractYouTubeInfo(previewRaw);

  const primaryDriveEmbed = getDrivePreviewUrl(primaryRaw);
  const previewDriveEmbed = getDrivePreviewUrl(previewRaw);

  const hasSeparatePreview = Boolean(previewYt || previewDriveEmbed);

  let sourceKind: ResolvedVideoMedia["sourceKind"] = "none";
  let embedUrl: string | null = null;
  let externalUrl: string | null = null;

  if (previewYt) {
    sourceKind = "youtube";
    embedUrl = getYouTubeEmbedUrl(previewYt);
  } else if (previewDriveEmbed) {
    sourceKind = "gdrive";
    embedUrl = previewDriveEmbed;
  } else if (primaryYt) {
    sourceKind = "youtube";
    embedUrl = getYouTubeEmbedUrl(primaryYt);
  } else if (primaryDriveEmbed) {
    sourceKind = "gdrive";
    embedUrl = primaryDriveEmbed;
  }

  if (primaryYt) {
    externalUrl = getYouTubeExternalUrl(primaryYt);
  } else {
    externalUrl = getDriveViewUrl(primaryRaw);
  }

  if (!externalUrl && previewYt) {
    externalUrl = getYouTubeExternalUrl(previewYt);
  } else if (!externalUrl && previewRaw) {
    externalUrl = getDriveViewUrl(previewRaw);
  }

  const customThumbnail = getDriveImageUrl(video.thumbnailUrl);
  const ytThumbId = primaryYt?.videoId ?? previewYt?.videoId;
  const thumbnailUrl = customThumbnail ?? (ytThumbId ? getYouTubeThumbnailUrl(ytThumbId) : null);

  const isShort =
    video.aspect === "portrait" ||
    Boolean(primaryYt?.isShort) ||
    Boolean(previewYt?.isShort);

  return {
    sourceKind,
    isShort,
    embedUrl,
    externalUrl,
    thumbnailUrl,
    hasSeparatePreview,
  };
}
