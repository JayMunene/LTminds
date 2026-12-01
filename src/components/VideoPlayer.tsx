"use client";
import { Modal } from "./ui";
import type { VideoItem } from "@/lib/library";

export function VideoPlayer({ video, onClose }: { video: VideoItem | null; onClose: () => void }) {
  return (
    <Modal open={Boolean(video)} onClose={onClose} label={video ? `Video: ${video.title}` : "Video"}>
      {video && (
        <div className="p-4 pt-16 sm:p-6 sm:pt-16">
          <div className="aspect-video overflow-hidden rounded-2xl bg-deep">
            {video.provider === "file" ? (
              <video src={video.embedUrl} controls autoPlay playsInline className="size-full" />
            ) : (
              <iframe src={video.embedUrl} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="size-full" />
            )}
          </div>
          <div className="px-2 pb-4 pt-6">
            <p className="eyebrow">{video.categoryLabel}{video.date ? ` · ${video.date}` : ""}</p>
            <h3 className="mt-2 font-serif text-3xl text-forest sm:text-4xl">{video.title}</h3>
            {video.description && <p className="mt-3 text-muted">{video.description}</p>}
          </div>
        </div>
      )}
    </Modal>
  );
}
