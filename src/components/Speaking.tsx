"use client";
import Portfolio from "./Portfolio";
import type { EngagementItem } from "@/lib/library";
import { Button, Reveal, SectionHead, useApp } from "./ui";

const TOPICS = ["Mental health", "Mindset and identity", "Relationships", "Leadership and workplace", "Youth", "Women's empowerment", "Faith and purpose"];

export default function Speaking({ engagements }: { engagements: EngagementItem[] }) {
  const { openForm } = useApp();
  return (
    <section id="speaking" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 py-20 sm:py-28 md:px-10 lg:py-40">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHead eyebrow="Speaking & conferences" title={<>Words that <em className="text-gold-text">open</em> rooms.</>}>Lisa brings psychological insight, warmth and clarity to conferences, panels and community events.</SectionHead>
          <Reveal delay={100}><div className="mt-9"><Button onClick={() => openForm("speaking")}>Invite Lisa to Speak</Button></div></Reveal>
        </div>
        <Reveal delay={100} className="lg:col-span-7">
          <p className="eyebrow">Seven topic areas</p>
          <ol className="mt-4 divide-y divide-gold/30 border-y border-gold/30">
            {TOPICS.map((t, i) => (
              <li key={t}><button onClick={() => openForm("speaking")} className="group flex w-full items-baseline justify-between gap-4 py-4 text-left">
                <span className="flex items-baseline gap-5"><span className="text-xs tracking-widest text-gold-text">0{i + 1}</span><span className="font-serif text-3xl text-forest/70 transition-all duration-500 group-hover:translate-x-2 group-hover:text-forest sm:text-4xl">{t}</span></span>
                {t === "Faith and purpose" && <span className="hidden shrink-0 rounded-full bg-tint px-3 py-1 text-xs text-forest sm:block">Tailored for Christian audiences</span>}
              </button></li>
            ))}
          </ol>
          <Portfolio engagements={engagements} />
        </Reveal>
      </div>
    </section>
  );
}
