"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE_IMAGES } from "@/lib/media";
import { Icon, Reveal } from "./ui";
import { VideoPlayer } from "./VideoPlayer";
import type { EngagementItem, VideoItem } from "@/lib/library";

export default function Portfolio({ engagements }: { engagements: EngagementItem[] }) {
  const [lb, setLb] = useState<{ e: EngagementItem; i: number } | null>(null);
  const [video, setVideo] = useState<VideoItem | null>(null);
  useEffect(() => {
    if (!lb) return;
    const n = lb.e.photos.length;
    const h = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setLb(null);
      if (ev.key === "ArrowRight") setLb((s) => s && { ...s, i: (s.i + 1) % n });
      if (ev.key === "ArrowLeft") setLb((s) => s && { ...s, i: (s.i - 1 + n) % n });
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [lb]);

  if (engagements.length === 0)
    return (
      <div className="mt-8 rounded-[2rem] border border-dashed border-gold/50 p-6 sm:p-8">
        <p className="eyebrow">Past engagements</p>
        <p className="mt-3 font-serif text-2xl text-forest">The speaking portfolio is being prepared.</p>
        <p className="mt-2 text-sm text-muted">Events, organisers, dates and photos will appear here once approved.</p>
      </div>
    );

  const photo = lb?.e.photos[lb.i];
  return (
    <div className="mt-10">
      <p className="eyebrow">Past engagements</p>
      <div className="mt-5 space-y-5">
        {engagements.map((e) => (
          <Reveal key={e.id}>
            <article className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory">
              <div className="grid gap-0 md:grid-cols-5">
                {e.photos.length > 0 ? (
                  <button onClick={() => setLb({ e, i: 0 })} className="group relative aspect-[4/3] overflow-hidden bg-forest md:col-span-2 md:aspect-auto md:min-h-[18rem]" aria-label={`Open photos from ${e.name}`}>
                    <Image src={e.photos[0].url} alt={e.photos[0].alt || e.name} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                    {e.photos.length > 1 && <span className="absolute bottom-3 right-3 rounded-full bg-deep/80 px-3 py-1 text-xs text-ivory">{e.photos.length} photos</span>}
                  </button>
                ) : (
                  <div className="relative aspect-[4/3] bg-forest md:col-span-2 md:aspect-auto"><Image src={SITE_IMAGES.leaves} alt="" fill sizes="40vw" className="object-cover opacity-50" /></div>
                )}
                <div className="p-6 sm:p-8 md:col-span-3">
                  <p className="eyebrow">{[e.date, e.location].filter(Boolean).join(" · ")}</p>
                  <h3 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">{e.name}</h3>
                  <p className="mt-1 text-sm text-gold-text">{e.organiser}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{e.role && <span className="rounded-full bg-tint px-3 py-1 text-xs text-forest">{e.role}</span>}{e.topic && <span className="rounded-full border border-gold/40 px-3 py-1 text-xs text-forest">{e.topic}</span>}</div>
                  {e.description && <p className="mt-4 text-sm leading-relaxed text-muted">{e.description}</p>}
                  <div className="mt-5 flex flex-wrap gap-5 text-sm">
                    {e.video && <button onClick={() => setVideo(e.video!)} className="text-forest underline decoration-gold underline-offset-[6px]">Watch video</button>}
                    {e.link && <a href={e.link} target="_blank" rel="noopener noreferrer" className="text-forest underline decoration-gold underline-offset-[6px]">Event link <span aria-hidden>↗</span></a>}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {lb && photo && (
        <div className="fixed inset-0 z-[110] grid place-items-center bg-deep/95 p-4" role="dialog" aria-modal aria-label={lb.e.name} onClick={() => setLb(null)}>
          <button aria-label="Close" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-ivory/30 text-ivory"><Icon name="close" /></button>
          <div className="relative h-[75dvh] w-[92vw] max-w-5xl" onClick={(ev) => ev.stopPropagation()}><Image src={photo.url} alt={photo.alt || `${lb.e.name}, photo ${lb.i + 1}`} fill sizes="92vw" className="rounded-2xl object-contain" /></div>
          {lb.e.photos.length > 1 && (
            <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4" onClick={(ev) => ev.stopPropagation()}>
              <button onClick={() => setLb({ ...lb, i: (lb.i - 1 + lb.e.photos.length) % lb.e.photos.length })} aria-label="Previous" className="grid size-11 place-items-center rounded-full border border-ivory/30 text-ivory"><Icon name="left" /></button>
              <span className="text-sm text-ivory/70">{lb.i + 1} / {lb.e.photos.length}</span>
              <button onClick={() => setLb({ ...lb, i: (lb.i + 1) % lb.e.photos.length })} aria-label="Next" className="grid size-11 place-items-center rounded-full border border-ivory/30 text-ivory"><Icon name="arrow" /></button>
            </div>
          )}
        </div>
      )}
      <VideoPlayer video={video} onClose={() => setVideo(null)} />
    </div>
  );
}
