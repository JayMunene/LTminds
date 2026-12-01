"use client";
import Image from "next/image";
import { useState } from "react";
import { SITE_IMAGES } from "@/lib/media";
import { Button, Icon, Reveal, SectionHead, useApp, type FormKind } from "./ui";

const PATHS: [string, string, FormKind][] = [
  ["I'd like therapy or counselling", "Individual or couples, in person or online", "therapy"],
  ["I'm interested in coaching", "Mindset, purpose and leadership", "coaching"],
  ["I represent an organisation", "Corporate wellness and training", "organisation"],
  ["I'm a school or parent", "Project ROOTED for ages 12 to 16", "school"],
  ["I'm planning an event", "Invite Lisa to speak", "speaking"],
  ["Something else", "A general question or message", "general"],
];

export function HelpPaths() {
  const { openForm } = useApp();
  return (
      <section id="help" className="mx-auto max-w-[1500px] px-5 py-20 sm:py-28 md:px-10 lg:py-40">
        <SectionHead eyebrow="How can we help?" title={<>Choose the path that <em className="text-gold-text">fits</em>.</>}>Each one opens a short, friendly form. Please do not share health or clinical history.</SectionHead>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-gold/30 bg-gold/30 md:grid-cols-2 lg:grid-cols-3">
          {PATHS.map(([t, d, k], i) => (
            <Reveal key={t} delay={(i % 3) * 80} className="bg-ivory">
              <button onClick={() => openForm(k)} className="group flex h-full w-full items-center justify-between gap-4 p-7 text-left transition-colors duration-500 hover:bg-forest sm:p-9">
                <span><span className="block font-serif text-3xl text-forest transition-colors group-hover:text-ivory">{t}</span><span className="mt-1 block text-sm text-muted transition-colors group-hover:text-ivory/70">{d}</span></span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-forest/20 text-forest transition-all group-hover:border-gold-light group-hover:bg-gold-light group-hover:text-deep"><Icon name="arrow" className="size-5" /></span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>
  );
}

export default function Contact() {
  const { openForm } = useApp();
  const [map, setMap] = useState(false);
  return (
    <>
      <HelpPaths />

      <section id="contact" className="scroll-mt-20 bg-beige py-20 sm:py-28 lg:py-36">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:px-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-5 font-serif text-[2.5rem] leading-[1.04] text-forest sm:text-6xl">Visit, call or write.</h2>
            <dl className="mt-8 divide-y divide-gold/30 border-y border-gold/30 text-sm">
              {[["Office", "LT Minds, 9 Park Square Mall, Ridgeways, off Kiambu Road, First Floor, Office F8, Nairobi, Kenya"], ["Hours", "Tuesday to Friday, 9:00am – 5:00pm, by appointment"], ["Parking", "Free"], ["Phone & WhatsApp", "+254 739 441 550"], ["Email", "lisa@ltminds.com"], ["Online", "Google Meet, for clients across the diaspora including the USA, UK, Canada, Norway, South Africa and Tanzania"]].map(([a, b]) => (
                <div key={a} className="grid gap-1 py-4 min-[420px]:grid-cols-[8rem_1fr] min-[420px]:gap-4"><dt className="text-muted">{a}</dt><dd className="break-words text-forest">{b}</dd></div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3"><a href="https://wa.me/254739441550" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-ivory transition hover:bg-deep"><Icon name="wa" />WhatsApp</a><Button variant="ghost" onClick={() => openForm("general")}>Send a message</Button></div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-gold/30 bg-forest lg:aspect-auto lg:h-full lg:min-h-[28rem]">
              {map ? (
                <iframe title="LT Minds office map" loading="lazy" className="size-full" src="https://www.google.com/maps?q=Park+Square+Mall+Ridgeways+Nairobi&output=embed" />
              ) : (
                <>
                  <Image src={SITE_IMAGES.leaves} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover opacity-30" />
                  <div className="absolute inset-0 grid place-items-center p-6 text-center text-ivory">
                    <div><Icon name="pin" className="mx-auto size-10 text-gold-light" /><p className="mt-4 font-serif text-3xl">Park Square Mall, Ridgeways</p><p className="mx-auto mt-2 max-w-xs text-sm text-ivory/70">The map loads only when you choose, to protect your privacy.</p><div className="mt-6"><Button variant="gold" onClick={() => setMap(true)}>Load Google Map</Button></div></div>
                  </div>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
