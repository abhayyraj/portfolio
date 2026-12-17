"use client";

import { useEffect } from "react";
import { getDrivePreviewUrl, getDriveViewUrl } from "@/lib/gdrive";
import { resolveVideoMedia } from "@/lib/media";

interface DrivePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  /** Full Google Drive link or primary video URL. */
  driveUrl?: string;
  /** YouTube / YouTube Shorts or Google Drive video URL. */
  videoUrl?: string;
  /** Optional short preview clip Google Drive link embedded inside the CRT modal. */
  previewDriveUrl?: string;
  aspect?: "landscape" | "portrait";
  mediaKind: "video" | "certificate";
}

export function DrivePreviewModal({
  isOpen,
  onClose,
  title,
  subtitle,
  driveUrl,
  videoUrl,
  previewDriveUrl,
  aspect,
  mediaKind,
}: DrivePreviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isVideo = mediaKind === "video";
  const resolvedVideo = isVideo
    ? resolveVideoMedia({ videoUrl, driveUrl, previewDriveUrl, aspect })
    : null;

  const embedUrl = isVideo
    ? (resolvedVideo?.embedUrl ?? null)
    : getDrivePreviewUrl(driveUrl ?? "");
  const externalUrl = isVideo
    ? (resolvedVideo?.externalUrl ?? null)
    : getDriveViewUrl(driveUrl ?? "");
  const isYouTube = isVideo && resolvedVideo?.sourceKind === "youtube";
  const isShort = isVideo && Boolean(resolvedVideo?.isShort);
  const hasSeparatePreview = isVideo && Boolean(resolvedVideo?.hasSeparatePreview);

  const headerTag = !isVideo
    ? "CERT VAULT // GOOGLE DRIVE"
    : isYouTube
      ? isShort
        ? "CRT PLAYER // YOUTUBE SHORT"
        : "CRT PLAYER // YOUTUBE"
      : "CRT PLAYER // GOOGLE DRIVE";

  const externalButtonLabel = isYouTube
    ? "WATCH ON YOUTUBE ↗"
    : hasSeparatePreview
      ? "FULL VIDEO IN DRIVE ↗"
      : "OPEN IN DRIVE ↗";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drive-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`w-full border-2 border-cyan-pop bg-surface shadow-[6px_6px_0_rgba(103,199,204,0.3)] ${
          isShort ? "max-w-lg" : "max-w-4xl"
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* CRT Bezel Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-elevated px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-arcade text-[10px] text-amber-pop sm:text-xs">{headerTag}</p>
              {hasSeparatePreview && (
                <span className="border border-mint-pop/70 bg-mint-pop/15 px-2 py-0.5 font-arcade text-[9px] text-mint-pop">
                  PREVIEW CUT
                </span>
              )}
              {isShort && (
                <span className="border border-coral-pop/70 bg-coral-pop/15 px-2 py-0.5 font-arcade text-[9px] text-coral-pop">
                  9:16
                </span>
              )}
            </div>
            <h3
              id="drive-modal-title"
              className="truncate text-base font-bold text-alabaster sm:text-lg"
            >
              {title}
            </h3>
            {subtitle && (
              <p className="truncate font-mono text-xs text-lavender">{subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-cyan-pop bg-cyan-pop/15 px-3 py-1.5 font-arcade text-[10px] text-cyan-pop transition-colors hover:bg-cyan-pop hover:text-canvas sm:text-xs"
              >
                {externalButtonLabel}
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="border-2 border-coral-pop bg-coral-pop/15 px-3 py-1.5 font-arcade text-[10px] text-coral-pop transition-colors hover:bg-coral-pop hover:text-canvas sm:text-xs"
            >
              ✕ CLOSE
            </button>
          </div>
        </div>

        {/* Embedded Media Frame or Fallback */}
        <div className="space-y-3 p-4 sm:p-5">
          {embedUrl ? (
            <>
              <div
                className={`overflow-hidden border-2 border-ink bg-canvas ${
                  !isVideo
                    ? "h-[68vh] min-h-[380px] w-full"
                    : isShort
                      ? "mx-auto aspect-[9/16] h-[min(70vh,620px)] max-w-full"
                      : "aspect-video w-full"
                }`}
              >
                <iframe
                  src={embedUrl}
                  title={title}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>

              {hasSeparatePreview && externalUrl && (
                <div className="flex flex-wrap items-center justify-between gap-2 border border-ink bg-canvas/80 px-3 py-2 font-mono text-xs text-lavender">
                  <span>Playing highlight preview clip. Want to see the complete cut?</span>
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-cyan-pop underline-offset-4 hover:underline"
                  >
                    Open full video in Drive ↗
                  </a>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-start justify-center gap-3 border-2 border-dashed border-amber-pop/70 bg-canvas p-6 sm:p-8">
              <span className="border border-amber-pop bg-amber-pop/15 px-2.5 py-1 font-arcade text-xs text-amber-pop">
                PREVIEW UNAVAILABLE
              </span>
              <h4 className="text-lg font-bold text-alabaster sm:text-xl">
                Inline preview is currently unavailable for this {isVideo ? "video" : "certificate"}
              </h4>
              <p className="text-sm leading-relaxed text-lavender">
                {externalUrl
                  ? `You can open it directly using the ${isYouTube ? "YouTube" : "Google Drive"} link in the top bar above.`
                  : "This item will be available to preview soon."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
