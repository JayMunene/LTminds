"use client";
import Image from "next/image";
import { SITE_IMAGES } from "@/lib/media";
import { Button, Icon, Reveal, SectionHead, useApp } from "./ui";

const VALUES = ["Compassion", "Integrity", "Excellence", "Accessibility", "Empowerment", "Transformation"];
const TIMELINE = [["2019–2022", "BSc (Hons) Psychology, Upper Second-Class Honours, Royal Holloway, University of London"], ["2022–2024", "Resident Psychologist and trainer, CBT Kenya"], ["2024", "Head Psychologist, Dr Pauline Ng'ang'a & Associates"], ["Today", "Founder & Lead Psychologist, LT Minds"]];

export default function Founder() {
  const { openForm } = useApp();
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="arch relative aspect-[4/5.2] bg-forest">
                <Image src={SITE_IMAGES.lisa} alt="Lisa Tiampati, Founder & Lead Psychologist of LT Minds" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[50%_25%] transition-transform duration-[1400ms] hover:scale-105" />
              </div>
              <div className="arch pointer-events-none absolute -inset-3 border border-gold/50" aria-hidden />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Meet the founder</p>
              <h2 className="mt-5 font-serif text-[2.5rem] leading-[1.04] text-forest sm:text-6xl lg:text-7xl">Lisa Tiampati</h2>
              <p className="mt-3 font-serif text-2xl italic text-gold-text">Founder &amp; Lead Psychologist</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Psychologist, psychotherapist and mental wellness advocate. “LT Minds was born out of a deep conviction that meaningful transformation begins in the mind.”</p>
            </Reveal>
            <Reveal delay={100}>
              <ol className="mt-10 divide-y divide-gold/30 border-y border-gold/30">
                {TIMELINE.map(([y, t]) => <li key={y} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6"><span className="text-xs uppercase tracking-widest text-gold-text">{y}</span><span className="text-sm leading-relaxed text-ink">{t}</span></li>)}
              </ol>
              <div className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-2">
                <p className="rounded-2xl bg-tint p-4"><strong className="font-medium text-forest">In progress:</strong> MSc Counselling, Westminster University, USA.</p>
                <p className="rounded-2xl bg-tint p-4"><strong className="font-medium text-forest">Trained in:</strong> Applied Behaviour Analysis (ABA) in the UK, qualified to work with people on the autism spectrum; CBT clinical training, CBT Kenya.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">{["CBT", "Mindfulness-Based Cognitive Therapy", "Person-Centred Therapy", "Art Therapy"].map((t) => <span key={t} className="rounded-full border border-gold/40 px-3.5 py-1.5 text-xs text-forest">{t}</span>)}</div>
              <p className="mt-6 text-xs uppercase tracking-widest text-gold-text">Interests</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">Anxiety, depression, emotional wellbeing, relationships, identity, self-worth, resilience, personal growth, child and adolescent mental health, and the autism spectrum.</p>
              <p className="mt-6 flex gap-2 text-xs leading-relaxed text-muted"><Icon name="shield" className="mt-0.5 size-4 shrink-0 text-gold" />Registered Psychologist, Counsellors and Psychologists Board (Kenya), Reg. No. C&amp;P/P/0864/2024, registered as Lisa Kibathi.</p>
              <div className="mt-8 flex flex-wrap items-center gap-4"><Button onClick={() => openForm("book")}>Book a Consultation</Button><a href="https://instagram.com/lisathepsychologist" target="_blank" rel="noreferrer" className="text-sm text-forest underline decoration-gold underline-offset-[6px]">@lisathepsychologist</a></div>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid gap-5 md:grid-cols-2 sm:mt-32">
          {[["Our mission", "To transform lives through accessible, evidence-based psychological care, mental health education and empowering wellness initiatives."], ["Our vision", "A world where individuals and communities are equipped to cultivate healthy minds, experience meaningful growth and live transformed lives."]].map(([t, d], i) => (
            <Reveal key={t} delay={i * 120}><div className="h-full rounded-[2rem] border border-gold/30 p-7 sm:p-10"><p className="eyebrow">{t}</p><p className="mt-5 font-serif text-2xl leading-snug text-forest sm:text-3xl">{d}</p></div></Reveal>
          ))}
        </div>
        <Reveal className="mt-10"><ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-serif text-3xl text-forest sm:text-4xl">{VALUES.map((v, i) => <li key={v} className="flex items-center gap-8">{v}{i < VALUES.length - 1 && <span className="hidden text-xl text-gold sm:inline">◆</span>}</li>)}</ul></Reveal>
      </div>
    </section>
  );
}
