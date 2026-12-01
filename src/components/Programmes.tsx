"use client";
import Image from "next/image";
import { useState } from "react";
import { SITE_IMAGES } from "@/lib/media";
import { Button, Icon, Reveal, useApp } from "./ui";

export function Corporate() {
  const { openForm } = useApp();
  return (
    <section id="corporate" className="scroll-mt-20 bg-beige py-20 sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-[1500px] items-center gap-10 px-5 md:px-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <p className="eyebrow">Corporate wellness · Training &amp; workshops</p>
          <h2 className="mt-5 font-serif text-[2.5rem] leading-[1.04] text-forest sm:text-6xl lg:text-7xl">Investing in Minds.<br /><em className="text-gold-text">Transforming Workplaces.</em></h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">Partner with LT Minds to build healthier, more resilient and psychologically empowered workplaces, through professional training, mental health education and facilitator-led workshops.</p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-4 lg:text-right"><Button onClick={() => openForm("organisation")}>Organisation enquiry</Button></Reveal>
      </div>
    </section>
  );
}

const GROUPS = {
  Junior: { age: "12–13 years", d: "A gentle, developmentally matched introduction to understanding emotions, identity and friendships." },
  Senior: { age: "14–16 years", d: "Deeper conversations for older teens, with a developmental focus suited to the pressures of this stage." },
} as const;
const OPTS = [["Essential ROOTED", "4", "sessions over 4 weeks", false], ["Growth ROOTED", "8", "sessions over 8 weeks", false], ["Complete ROOTED", "15", "sessions across a term or academic year", true]] as const;

export function Rooted() {
  const { openForm } = useApp();
  const [g, setG] = useState<keyof typeof GROUPS>("Junior");
  return (
    <section id="rooted" className="relative isolate scroll-mt-20 overflow-hidden bg-forest py-20 text-ivory sm:py-28 lg:py-40">
      <Image src={SITE_IMAGES.leaves} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="-z-10 object-cover opacity-20 mix-blend-luminosity" />
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <Reveal className="max-w-3xl">
          <p className="eyebrow !text-gold-light">Schools, youth &amp; mentorship</p>
          <h2 className="mt-5 font-serif text-[3rem] leading-[1] sm:text-7xl lg:text-8xl">Project <em className="text-gold-light">ROOTED</em></h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">A structured programme that helps young people grow grounded in who they are. It includes ten topics, teen mentorship, and sessions for parents and educators.</p>
        </Reveal>
        <ul className="mt-8 flex flex-wrap gap-2">{["Ten topics", "Teen mentorship", "Parent and educator sessions", "Safeguarding statement"].map((t) => <li key={t} className="rounded-full border border-ivory/30 px-4 py-1.5 text-sm text-ivory/90">{t}</li>)}</ul>
        <div className="mt-10 flex gap-2" role="tablist">
          {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((k) => <button key={k} role="tab" aria-selected={g === k} onClick={() => setG(k)} className={`rounded-full border px-5 py-3 text-sm transition ${g === k ? "border-gold-light bg-gold-light text-deep" : "border-ivory/30 hover:border-gold-light"}`}>{k} ROOTED</button>)}
        </div>
        <div key={g} className="mt-6 rounded-[2rem] border border-ivory/20 bg-deep/40 p-6 backdrop-blur sm:p-10" style={{ animation: "pop .5s" }}>
          <p className="font-serif text-5xl text-gold-light sm:text-6xl">{GROUPS[g].age}</p>
          <p className="mt-3 max-w-xl text-ivory/75">{GROUPS[g].d}</p>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {OPTS.map(([t, n, d, flag], i) => (
            <Reveal key={t} delay={i * 100}>
              <div className={`relative h-full rounded-[2rem] border p-7 transition duration-500 hover:-translate-y-1 sm:p-9 ${flag ? "border-gold-light bg-gold-light text-deep" : "border-ivory/20 hover:border-gold-light"}`}>
                {flag && <span className="absolute right-6 top-6 rounded-full bg-deep px-3 py-1 text-[0.65rem] uppercase tracking-widest text-gold-light">Flagship</span>}
                <p className="font-serif text-8xl font-light leading-none">{n}</p>
                <h3 className="mt-5 font-serif text-3xl">{t}</h3>
                <p className={`mt-1 text-sm ${flag ? "text-deep/70" : "text-ivory/75"}`}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <p className="flex gap-3 text-sm leading-relaxed text-ivory/75 lg:col-span-8"><Icon name="shield" className="mt-0.5 size-5 shrink-0 text-gold-light" />Each session is about 60 minutes: around 35 minutes of guided teaching, then activities, discussion and reflection. Safeguarding is central to every school partnership.</p>
          <div className="lg:col-span-4 lg:text-right"><Button variant="gold" onClick={() => openForm("school")}>School &amp; youth enquiry</Button></div>
        </Reveal>
      </div>
    </section>
  );
}
