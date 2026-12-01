"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { SITE_IMAGES } from "@/lib/media";
import { Icon, Modal, Reveal, SectionHead } from "./ui";
import { VideoPlayer } from "./VideoPlayer";
import type { ArticleItem, DownloadItem, VideoItem } from "@/lib/library";

const Play = () => <svg viewBox="0 0 24 24" className="size-6 translate-x-px" fill="currentColor" aria-hidden><path d="M8 5.5v13l11-6.5z" /></svg>;

export default function Resources({ videos, articles, downloads }: { videos: VideoItem[]; articles: ArticleItem[]; downloads: DownloadItem[] }) {
  const [cat, setCat] = useState("all");
  const [playing, setPlaying] = useState<VideoItem | null>(null);
  const [reading, setReading] = useState<ArticleItem | null>(null);
  const cats = useMemo(() => Array.from(new Map(videos.map((v) => [v.category, v.categoryLabel])).entries()), [videos]);
  const shown = cat === "all" ? videos : videos.filter((v) => v.category === cat);
  const downloadHref = (item: DownloadItem) => {
    const url = new URL(item.fileUrl);
    url.searchParams.set("download", `${item.title}.pdf`);
    return url.toString();
  };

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

        <div className="mt-20 grid gap-16">
          <section aria-label="Articles">
            <SectionHead eyebrow="Articles" title={<>Read, learn, <em className="text-gold-text">grow</em>.</>}>Plain-language reading on mental health and wellbeing.</SectionHead>
            {articles.length === 0 ? (
              <Reveal className="mt-8 rounded-[2rem] border border-dashed border-gold/50 p-8 text-center sm:p-12">
                <p className="font-serif text-3xl text-forest">Articles are on their way.</p>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted">New articles will appear here when they are published.</p>
              </Reveal>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article, i) => (
                  <Reveal key={article.id} delay={(i % 3) * 100}>
                    <button onClick={() => setReading(article)} className="group flex h-full w-full flex-col overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-30px_rgba(31,51,40,.45)]">
                      <span className="relative block aspect-[16/9] w-full overflow-hidden bg-forest">
                        <Image src={article.cover || SITE_IMAGES.leaves} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className={`object-cover ${article.cover ? "" : "opacity-50"}`} />
                      </span>
                      <span className="flex flex-1 flex-col p-6 sm:p-7">
                        <span className="eyebrow">Article</span>
                        <span className="mt-3 block break-words font-serif text-2xl leading-tight text-forest sm:text-3xl">{article.title}</span>
                        <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{article.summary}</span>
                        <span className="mt-auto flex items-center gap-2 pt-5 text-sm text-forest underline decoration-gold underline-offset-[6px]">Read article<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span>
                      </span>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}
          </section>

          <section aria-label="Downloads">
            <SectionHead eyebrow="Downloads" title={<>Tools to keep and <em className="text-gold-text">use</em>.</>}>Practical guides and materials you can download.</SectionHead>
            {downloads.length === 0 ? (
              <Reveal className="mt-8 rounded-[2rem] border border-dashed border-gold/50 p-8 text-center sm:p-12">
                <p className="font-serif text-3xl text-forest">Downloadable materials are on their way.</p>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted">Published PDF guides and handouts will appear here.</p>
              </Reveal>
            ) : (
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {downloads.map((item, i) => (
                  <Reveal key={item.id} delay={(i % 2) * 100}>
                    <article className="flex h-full flex-col justify-between gap-6 rounded-[2rem] border border-gold/30 bg-ivory p-6 sm:flex-row sm:items-center sm:p-8">
                      <div className="flex min-w-0 items-start gap-4">
                        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-tint text-xs font-semibold tracking-widest text-forest">PDF</span>
                        <span className="min-w-0">
                          <span className="block break-words font-serif text-2xl leading-tight text-forest">{item.title}</span>
                          <span className="mt-2 block text-sm leading-relaxed text-muted">{item.description}</span>
                        </span>
                      </div>
                      <a href={downloadHref(item)} download className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-forest px-5 py-3 text-sm font-medium text-ivory transition hover:bg-deep sm:self-auto">Download PDF<Icon name="arrow" className="size-4" /></a>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
      <VideoPlayer video={playing} onClose={() => setPlaying(null)} />
      <Modal open={Boolean(reading)} onClose={() => setReading(null)} label={reading?.title ?? "Article"}>
        {reading && <article className="p-6 pt-16 sm:p-8 sm:pt-14 md:p-12 md:pt-14">
          <p className="eyebrow">Article</p>
          <h2 className="mt-3 break-words font-serif text-4xl text-forest sm:text-5xl">{reading.title}</h2>
          <p className="mt-3 text-muted">{reading.summary}</p>
          {reading.cover && <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl"><Image src={reading.cover} alt="" fill sizes="(min-width:768px) 80vw, 100vw" className="object-cover" /></div>}
          <div className="mt-8 whitespace-pre-line break-words text-base leading-relaxed text-ink">{reading.body}</div>
        </article>}
      </Modal>
    </section>
  );
}
