/**
 * Utilities for working with Google Drive share links.
 * Accepts common Drive URLs like:
 * - https://drive.google.com/file/d/FILE_ID/view?usp=sharing
 * - https://drive.google.com/file/d/FILE_ID/preview
 * - https://drive.google.com/open?id=FILE_ID
 * - https://drive.google.com/uc?id=FILE_ID&export=view
 * - https://drive.google.com/thumbnail?id=FILE_ID&sz=w1200
 * - Or a raw FILE_ID string
 */

const DRIVE_ID_REGEX = /^[a-zA-Z0-9_-]{10,}$/;

export function extractDriveFileId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed || trimmed.includes("YOUR_GOOGLE_DRIVE_")) {
    return null;
  }

  if (DRIVE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const pathMatch = url.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (pathMatch?.[1]) {
      return pathMatch[1];
    }

    const lhMatch = url.pathname.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (url.hostname.endsWith("googleusercontent.com") && lhMatch?.[1]) {
      return lhMatch[1];
    }

    const queryId = url.searchParams.get("id");
    if (queryId && DRIVE_ID_REGEX.test(queryId)) {
      return queryId;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Returns an embeddable Google Drive `/preview` URL suitable for <iframe>
 * playback of videos and viewing PDF/image certificates.
 */
export function getDrivePreviewUrl(urlOrId: string): string | null {
  const fileId = extractDriveFileId(urlOrId);
  if (!fileId) return null;
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

/**
 * Returns a standard shareable Google Drive view URL for fallback external links.
 */
export function getDriveViewUrl(urlOrId: string): string | null {
  const fileId = extractDriveFileId(urlOrId);
  if (!fileId) return null;
  return `https://drive.google.com/file/d/${fileId}/view`;
}

/**
 * Returns a direct image URL for Google Drive-hosted thumbnails using Drive's
 * thumbnail endpoint (`sz=w<width>`), or passes through direct HTTPS image URLs.
 */
export function getDriveImageUrl(urlOrId?: string, width = 1200): string | null {
  if (!urlOrId) return null;
  const trimmed = urlOrId.trim();
  if (!trimmed || trimmed.includes("YOUR_GOOGLE_DRIVE_")) {
    return null;
  }

  const fileId = extractDriveFileId(trimmed);
  if (fileId) {
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w${width}`;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return trimmed;
    }
  } catch {
    return null;
  }

  return null;
}
