"use client";

import Image from "next/image";
import { useState } from "react";
import type { CertificateItem, VideoProject } from "@/data/portfolio";
import { getDrivePreviewUrl, getDriveViewUrl } from "@/lib/gdrive";
import { resolveVideoMedia } from "@/lib/media";
import { DrivePreviewModal } from "@/components/shared/DrivePreviewModal";

interface VideoShowcaseClientProps {
  videos: VideoProject[];
  certificates: CertificateItem[];
}

type VideoFilter = "All" | VideoProject["category"];
type CertFilter = "All" | CertificateItem["category"];

const VIDEO_CATEGORIES: VideoFilter[] = [
  "All",
  "Reels / Shorts",
  "YouTube / Long-Form",
  "Motion / Edits",
  "Commercial",
];

const CERT_CATEGORIES: CertFilter[] = ["All", "Video Editing", "Frontend", "General"];

type ActiveModalItem =
  | {
      kind: "video";
      title: string;
      subtitle: string;
      driveUrl?: string;
      videoUrl?: string;
      previewDriveUrl?: string;
      aspect?: "landscape" | "portrait";
    }
  | {
      kind: "certificate";
      title: string;
      subtitle: string;
      driveUrl: string;
      videoUrl?: undefined;
      previewDriveUrl?: undefined;
      aspect?: undefined;
    };

export function VideoShowcaseClient({
  videos,
  certificates,
}: VideoShowcaseClientProps) {
  const [selectedVideoCategory, setSelectedVideoCategory] = useState<VideoFilter>("All");
  const [selectedCertCategory, setSelectedCertCategory] = useState<CertFilter>("All");
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});
  const [modalItem, setModalItem] = useState<ActiveModalItem | null>(null);

  const filteredVideos =
    selectedVideoCategory === "All"
      ? videos
      : videos.filter((video) => video.category === selectedVideoCategory);

  const filteredCertificates =
    selectedCertCategory === "All"
      ? certificates
      : certificates.filter((cert) => cert.category === selectedCertCategory);

  return (
    <div className="space-y-12">
      {/* Edited Videos Showcase */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-arcade text-xs text-amber-pop">
              {"01 // EDITED VIDEOS GALLERY"}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-alabaster sm:text-3xl">
              Showreel &amp; Timeline Cuts
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter videos by category"
            className="flex flex-wrap gap-2"
          >
            {VIDEO_CATEGORIES.map((category) => {
              const isSelected = selectedVideoCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedVideoCategory(category)}
                  className={`border-2 px-3 py-1.5 font-arcade text-[10px] transition-colors sm:text-xs ${
                    isSelected
                      ? "border-amber-pop bg-amber-pop text-canvas"
                      : "border-ink bg-surface text-lavender hover:border-amber-pop/70 hover:text-alabaster"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filteredVideos.length === 0 ? (
          <div className="retro-card p-6 font-mono text-sm text-lavender">
            No edits listed under this category yet. Select another filter or browse{" "}
            <button
              type="button"
              onClick={() => setSelectedVideoCategory("All")}
              className="text-amber-pop underline underline-offset-4"
            >
              All
            </button>
            .
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredVideos.map((video) => {
              const media = resolveVideoMedia(video);
              const hasLiveMedia = Boolean(media.embedUrl);
              const isYouTube = media.sourceKind === "youtube";
              const thumbnailSrc = !failedThumbIds[video.id] ? media.thumbnailUrl : null;
              const thumbErrorFallback = failedThumbIds[video.id] === true;

              const statusPillLabel = isYouTube
                ? media.isShort
                  ? "YT SHORT"
                  : "YOUTUBE"
                : media.hasSeparatePreview
                  ? "PREVIEW CUT"
                  : hasLiveMedia
                    ? "FULL EDIT"
                    : "COMING SOON";

              const statusPillStyle = isYouTube
                ? "border-coral-pop bg-coral-pop/15 text-coral-pop"
                : hasLiveMedia
                  ? "border-mint-pop bg-mint-pop/15 text-mint-pop"
                  : "border-ink bg-elevated text-lavender";

              const openVideoModal = () =>
                setModalItem({
                  kind: "video",
                  title: video.title,
                  subtitle: `${video.category} · ${video.duration} · ${video.role}`,
                  driveUrl: video.driveUrl,
                  videoUrl: video.videoUrl,
                  previewDriveUrl: video.previewDriveUrl,
                  aspect: video.aspect,
                });

              return (
                <article
                  key={video.id}
                  className="retro-card flex flex-col justify-between p-5 sm:p-6"
                >
                  <div className="space-y-4">
                    {/* Retro CRT Screen Preview Header + Thumbnail */}
                    <div className="border-2 border-ink bg-canvas p-3 sm:p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="border border-amber-pop/80 bg-amber-pop/15 px-2 py-0.5 font-arcade text-[10px] text-amber-pop">
                          {video.category}
                        </span>
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className={`border px-2 py-0.5 text-[10px] ${statusPillStyle}`}>
                            {statusPillLabel}
                          </span>
                          <span className="text-gold-pop">[{video.duration}]</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={openVideoModal}
                        className={`group relative mt-3 flex aspect-video w-full items-center justify-between overflow-hidden text-left transition-colors ${
                          thumbnailSrc
                            ? "border-2 border-amber-pop/60 bg-surface hover:border-amber-pop"
                            : "border border-dashed border-ink bg-surface/80 px-4 py-5 hover:border-amber-pop"
                        }`}
                      >
                        {thumbnailSrc ? (
                          <>
                            <Image
                              src={thumbnailSrc}
                              alt={`${video.title} thumbnail`}
                              fill
                              unoptimized
                              sizes="(max-width: 768px) 100vw, 50vw"
                              referrerPolicy="no-referrer"
                              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              onError={() =>
                                setFailedThumbIds((prev) => ({
                                  ...prev,
                                  [video.id]: true,
                                }))
                              }
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-canvas/90 via-canvas/20 to-transparent"
                            />
                            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3">
                              <span className="border border-amber-pop/80 bg-canvas/85 px-2.5 py-1 font-arcade text-[10px] text-alabaster">
                                {media.isShort
                                  ? "WATCH SHORT"
                                  : media.hasSeparatePreview
                                    ? "WATCH PREVIEW CLIP"
                                    : "WATCH IN CRT PLAYER"}
                              </span>
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-amber-pop bg-canvas/90 font-arcade text-xs text-amber-pop transition-colors group-hover:bg-amber-pop group-hover:text-canvas">
                                ▶
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="space-y-1 pr-3 font-mono text-xs text-lavender group-hover:text-alabaster">
                              <span className="block">
                                {media.hasSeparatePreview
                                  ? "Click to watch highlight preview clip"
                                  : hasLiveMedia
                                    ? "Click to play video edit"
                                    : "Preview coming soon"}
                              </span>
                              <span className="block text-[11px] text-lavender/75">
                                {thumbErrorFallback
                                  ? "Cover preview unavailable — click to watch video"
                                  : media.externalUrl
                                    ? `Also available on ${isYouTube ? "YouTube" : "Drive"}`
                                    : "Video link pending"}
                              </span>
                            </span>
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-amber-pop bg-amber-pop/15 font-arcade text-sm text-amber-pop transition-transform group-hover:scale-105">
                              ▶
                            </span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-alabaster sm:text-xl">
                        {video.title}
                      </h3>
                      <p className="font-mono text-xs text-cyan-pop">ROLE: {video.role}</p>
                      <p className="text-sm leading-relaxed text-lavender">{video.summary}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {video.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-ink bg-elevated px-2.5 py-0.5 font-mono text-xs text-alabaster"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-ink pt-4">
                    <button
                      type="button"
                      onClick={openVideoModal}
                      className="retro-btn bg-amber-pop px-4 py-2 font-arcade text-xs font-bold text-canvas"
                    >
                      {media.hasSeparatePreview
                        ? "▶ WATCH PREVIEW"
                        : media.isShort
                          ? "▶ WATCH SHORT"
                          : "▶ WATCH VIDEO"}
                    </button>
                    {media.externalUrl && (
                      <a
                        href={media.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="retro-btn bg-elevated px-3.5 py-2 font-arcade text-xs text-cyan-pop"
                      >
                        {isYouTube
                          ? "YOUTUBE ↗"
                          : media.hasSeparatePreview
                            ? "FULL VIDEO ↗"
                            : "OPEN IN DRIVE ↗"}
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Certificates Vault */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-arcade text-xs text-mint-pop">
              {"02 // CREDENTIALS & AWARDS"}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-alabaster sm:text-3xl">
              Certificates &amp; Credentials
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-wrap gap-2"
          >
            {CERT_CATEGORIES.map((category) => {
              const isSelected = selectedCertCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCertCategory(category)}
                  className={`border-2 px-3 py-1.5 font-arcade text-[10px] transition-colors sm:text-xs ${
                    isSelected
                      ? "border-mint-pop bg-mint-pop text-canvas"
                      : "border-ink bg-surface text-lavender hover:border-mint-pop/70 hover:text-alabaster"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filteredCertificates.length === 0 ? (
          <div className="retro-card p-6 font-mono text-sm text-lavender">
            {certificates.length === 0
              ? "Certificates are currently being curated and will be added here soon."
              : "No certificates listed under this category yet."}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {filteredCertificates.map((cert) => {
              const hasLiveDrive = Boolean(getDrivePreviewUrl(cert.driveUrl));
              const viewUrl = getDriveViewUrl(cert.driveUrl);

              return (
                <article
                  key={cert.id}
                  className="retro-card flex flex-col justify-between p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="border border-mint-pop/70 bg-mint-pop/15 px-2 py-0.5 font-arcade text-[10px] text-mint-pop">
                        {cert.category}
                      </span>
                      <span className="font-mono text-xs text-gold-pop">{cert.year}</span>
                    </div>

                    <h3 className="text-base font-bold text-alabaster sm:text-lg">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs text-lavender">{cert.issuer}</p>
                    <p className="font-mono text-[11px] text-cyan-pop">
                      {hasLiveDrive ? "● Verified Credential" : "○ Credential Coming Soon"}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-ink pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setModalItem({
                          kind: "certificate",
                          title: cert.title,
                          subtitle: `${cert.issuer} · ${cert.year}`,
                          driveUrl: cert.driveUrl,
                        })
                      }
                      className="retro-btn bg-elevated px-3 py-1.5 font-arcade text-[11px] text-mint-pop"
                    >
                      ◈ VIEW CERT
                    </button>
                    {viewUrl && (
                      <a
                        href={viewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="retro-btn bg-surface px-3 py-1.5 font-arcade text-[11px] text-alabaster"
                      >
                        DRIVE ↗
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <DrivePreviewModal
        isOpen={Boolean(modalItem)}
        onClose={() => setModalItem(null)}
        title={modalItem?.title ?? ""}
        subtitle={modalItem?.subtitle}
        driveUrl={modalItem?.driveUrl}
        videoUrl={modalItem?.videoUrl}
        previewDriveUrl={modalItem?.previewDriveUrl}
        aspect={modalItem?.aspect}
        mediaKind={modalItem?.kind ?? "video"}
      />
    </div>
  );
}
