"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { SITE_IMAGES } from "@/lib/media";
import { Icon, Reveal, SectionHead, useApp } from "./ui";
import { VideoPlayer } from "./VideoPlayer";
import type { VideoItem } from "@/lib/library";

const SOON = [["Articles", "Plain-language reading on mental health and wellbeing."], ["Downloads", "Practical guides and tools you can keep."]];
const Play = () => <svg viewBox="0 0 24 24" className="size-6 translate-x-px" fill="currentColor" aria-hidden><path d="M8 5.5v13l11-6.5z" /></svg>;

export default function Resources({ videos }: { videos: VideoItem[] }) {
  const { openForm } = useApp();
  const [cat, setCat] = useState("all");
  const [playing, setPlaying] = useState<VideoItem | null>(null);
  const cats = useMemo(() => Array.from(new Map(videos.map((v) => [v.category, v.categoryLabel])).entries()), [videos]);
  const shown = cat === "all" ? videos : videos.filter((v) => v.category === cat);

  return (
    <section id="resources" className="scroll-mt-20 bg-beige py-20 sm:py-28 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead eyebrow="Video library" title={<>Watch, listen, <em className="text-gold-text">reflect</em>.</>}>Talks, conversations and teaching from Lisa, added as they are recorded.</SectionHead>

        {videos.length === 0 ? (
          <Reveal className="mt-14">
            <div className="rounded-[2rem] border border-dashed border-gold/50 p-8 text-center sm:p-14">
              <p className="font-serif text-3xl text-forest sm:text-4xl">Videos are on their way.</p>
              <p className="mx-auto mt-3 max-w-md text-muted">New talks and teaching will appear here as soon as they are published.</p>
            </div>
          </Reveal>
        ) : (
          <>
            {cats.length > 1 && (
              <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter videos">
                {[["all", "All videos"], ...cats].map(([k, l]) => <button key={k} onClick={() => setCat(k)} aria-pressed={cat === k} className={`rounded-full border px-5 py-2.5 text-sm transition ${cat === k ? "border-forest bg-forest text-ivory" : "border-gold/40 text-forest hover:border-forest"}`}>{l}</button>)}
              </div>
            )}
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((v, i) => (
                <Reveal key={v.id} delay={(i % 3) * 100}>
                  <button onClick={() => setPlaying(v)} className="group flex h-full w-full flex-col overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-30px_rgba(31,51,40,.45)]">
                    <span className="relative block aspect-video overflow-hidden bg-forest">
                      {v.thumb ? <Image src={v.thumb} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" /> : <Image src={SITE_IMAGES.leaves} alt="" fill sizes="33vw" className="object-cover opacity-50" />}
                      <span className="absolute inset-0 bg-gradient-to-t from-deep/50 to-transparent" />
                      <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory/95 text-forest shadow-xl transition duration-500 group-hover:scale-110 group-hover:bg-gold-light"><Play /></span>
                      {v.featured && <span className="absolute left-4 top-4 rounded-full bg-gold-light px-3 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-deep">Featured</span>}
                    </span>
                    <span className="flex flex-1 flex-col p-6 sm:p-7">
                      <span className="eyebrow">{v.categoryLabel}{v.date ? ` · ${v.date}` : ""}</span>
                      <span className="mt-3 block font-serif text-2xl leading-tight text-forest sm:text-3xl">{v.title}</span>
                      {v.description && <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{v.description}</span>}
                      <span className="mt-auto flex items-center gap-2 pt-5 text-sm text-forest underline decoration-gold underline-offset-[6px]">Watch video<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </>
        )}

        <div className="mt-16 grid gap-5 sm:mt-20 md:grid-cols-2">
          {SOON.map(([t, d], i) => (
            <Reveal key={t} delay={i * 100}>
              <button onClick={() => openForm("general")} className="group flex h-full min-h-[14rem] w-full flex-col justify-between rounded-[2rem] border border-gold/30 bg-ivory p-7 text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-forest sm:p-9">
                <span className="w-fit rounded-full bg-tint px-3 py-1 text-xs text-forest">Coming soon</span>
                <span><span className="block font-serif text-4xl text-forest">{t}</span><span className="mt-2 block text-sm text-muted">{d}</span><span className="mt-5 inline-flex items-center gap-2 text-sm text-forest underline decoration-gold underline-offset-[6px]">Ask to be notified<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span></span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <VideoPlayer video={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
