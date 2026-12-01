"use client";
import { useState } from "react";
import { Directory } from "../components/Directory";
import { Rooted, Corporate } from "../components/Programmes";
import Therapy from "../components/Therapy";
import { PageHeader, Reveal, SectionHead } from "../components/ui";
import { SPECIALTIES } from "@/data";

export function Specialties() {
  const [pick, setPick] = useState<{ specialty?: string }>({});
  return (
    <>
      <PageHeader crumb="Specialties" eyebrow="Specialties & directory" title={<>Find the person who <em className="text-gold-text">fits</em>.</>}>Choose a concern to begin, then refine by modality, format and insurance.</PageHeader>
      <section className="mx-auto max-w-[1500px] px-5 pt-14 md:px-10 sm:pt-20">
        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-gold/30 bg-gold/30 sm:grid-cols-2 lg:grid-cols-5">
          {SPECIALTIES.map((s) => (
            <button key={s.k} onClick={() => { setPick({ specialty: pick.specialty === s.k ? undefined : s.k }); document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" }); }} aria-pressed={pick.specialty === s.k}
              className={`group p-6 text-left transition-colors duration-500 sm:p-7 ${pick.specialty === s.k ? "bg-forest text-ivory" : "bg-ivory hover:bg-tint"}`}>
              <span className="block font-serif text-3xl">{s.k}</span><span className={`mt-2 block text-sm ${pick.specialty === s.k ? "text-ivory/75" : "text-muted"}`}>{s.d}</span>
            </button>
          ))}
        </div>
      </section>
      <section id="directory" className="mx-auto max-w-[1500px] scroll-mt-24 px-5 py-16 md:px-10 sm:py-24">
        <Directory initial={pick} />
      </section>
      <Therapy />
      <Corporate />
      <Rooted />
    </>
  );
}

export function Clinicians() {
  return (
    <>
      <PageHeader crumb="Clinicians" eyebrow="Our clinicians" title={<>People you can <em className="text-gold-text">trust</em>.</>}>Licensed clinicians, each offering a free 15-minute intro call so you can find the right fit.</PageHeader>
      <section className="mx-auto max-w-[1500px] px-5 py-16 md:px-10 sm:py-24"><Directory /></section>
      <Reveal className="mx-auto max-w-[1500px] px-5 pb-24 md:px-10"><SectionHead eyebrow="A note" title={<>Care you can <em className="text-gold-text">verify</em>.</>}>Lisa Tiampati is a Registered Psychologist (Counsellors and Psychologists Board, Kenya, Reg. No. C&amp;P/P/0864/2024, registered as Lisa Kibathi). Illustrative profiles show how associate clinicians will appear.</SectionHead></Reveal>
    </>
  );
}
