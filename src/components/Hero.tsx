"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { navigate } from "@/router";
import { SITE_IMAGES } from "@/lib/media";
import { Button, Icon } from "./ui";

export default function Hero() {
    const wrap = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let raf = 0;
    const f = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        el.style.setProperty("--py", `${y * 0.12}px`);
        el.style.setProperty("--ty", `${y * -0.08}px`);
        el.style.setProperty("--fade", `${Math.max(0, 1 - y / 700)}`);
        el.style.setProperty("--zoom", `${1.08 - y / 9000}`);
      });
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <section ref={wrap} id="top" className="relative overflow-hidden">
      {/* editorial gridlines */}
      <div className="pointer-events-none absolute inset-0 mx-auto grid max-w-[1500px] grid-cols-4 px-5 md:px-10" aria-hidden>
        {[0, 1, 2, 3].map((i) => <div key={i} className="border-l border-gold/20 last:border-r" />)}
      </div>
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-12 px-5 pb-20 pt-10 sm:pt-14 md:px-10 lg:grid-cols-12 lg:pb-32 lg:pt-20">
        <div className="lg:col-span-7" style={{ transform: "translateY(var(--ty,0))", opacity: "var(--fade,1)" }}>
          <p className="eyebrow mask !tracking-[0.16em] sm:!tracking-[0.22em]"><span style={{ ["--d" as string]: "100ms" }}>Psychology · Counselling · Coaching · Kenya &amp; the diaspora</span></p>
          <h1 className="mt-8 font-serif text-[clamp(3rem,13vw,5.5rem)] font-light leading-[0.92] tracking-[-0.025em] text-forest sm:text-[clamp(5rem,8.6vw,8.8rem)]">
            <span className="mask"><span style={{ ["--d" as string]: "250ms" }}>A renewed</span></span>
            <span className="mask"><span style={{ ["--d" as string]: "380ms" }}>mind<em className="text-gold">.</em></span></span>
            <span className="mask mt-3 italic text-gold-text"><span style={{ ["--d" as string]: "600ms" }}>A transformed</span></span>
            <span className="mask italic text-gold-text"><span style={{ ["--d" as string]: "720ms" }}>life<span className="text-gold">.</span></span></span>
          </h1>
          <div className="mask mt-10 max-w-xl"><span style={{ ["--d" as string]: "950ms" }} className="text-lg leading-relaxed text-muted sm:text-xl">At LT Minds, we believe that transformation begins within. Through psychological care, mental health education and wellness initiatives, we help individuals, organisations and communities cultivate healthier minds and more meaningful lives.</span></div>
          <div className="mt-10 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center [&>button]:w-full min-[480px]:[&>button]:w-auto" style={{ animation: "fade 1.2s 1.3s both" }}>
            <Button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}>Explore Our Services</Button>
            <Button variant="ghost" onClick={() => navigate("/book")}>Book a Consultation</Button>
          </div>
          <div className="mt-8 inline-flex max-w-full items-center gap-3 rounded-full border border-gold/40 bg-ivory/80 px-4 py-2 text-xs tracking-wide text-forest backdrop-blur" style={{ animation: "fade 1.2s 1.5s both" }}>
            <span className="size-1.5 shrink-0 rounded-full bg-sage" />In person in Nairobi <span className="text-gold">•</span> Online via Google Meet
          </div>
        </div>

        <div className="relative lg:col-span-5" style={{ animation: "fade 1.6s .3s both" }}>
          <div className="arch relative mx-auto aspect-[4/5.4] w-full max-w-md lg:max-w-none" style={{ transform: "translateY(var(--py,0))" }}>
            <Image src={SITE_IMAGES.room} alt="A calm consulting room with morning light, a deep green armchair and a leafy plant" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" style={{ transform: "scale(var(--zoom,1.08))" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/30 via-transparent to-transparent" />
          </div>
          <div className="arch pointer-events-none absolute -inset-3 mx-auto max-w-md border border-gold/50 lg:max-w-none" aria-hidden />
          <figure className="absolute -left-4 bottom-12 hidden max-w-[15rem] rounded-2xl border border-gold/30 bg-ivory/95 p-5 shadow-xl backdrop-blur md:block lg:-left-14" style={{ animation: "pop 1s 1.6s both" }}>
            <Icon name="leaf" className="size-5 text-gold" />
            <blockquote className="mt-3 font-serif text-xl leading-snug text-forest">Renewing Your Mind, Transforming Your Life.</blockquote>
            <figcaption className="mt-3 text-[0.65rem] uppercase tracking-[0.2em] text-muted">Leading in Transforming Minds</figcaption>
          </figure>
        </div>
      </div>

      <a href="#audiences" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-forest md:flex" style={{ opacity: "var(--fade,1)" }}>
        Scroll to explore
        <span className="grid h-10 w-6 place-items-start justify-center rounded-full border border-forest/40 pt-2"><span className="h-2 w-px bg-forest" style={{ animation: "floaty 1.6s infinite" }} /></span>
      </a>

      <div className="relative overflow-hidden border-y border-gold/30 bg-beige py-4" aria-hidden>
        <div className="flex w-max gap-12 whitespace-nowrap font-serif text-2xl italic text-forest/70" style={{ animation: "drift 40s linear infinite" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-12">
              {["Therapy & counselling", "Coaching", "Corporate wellness", "Project ROOTED", "Speaking & conferences", "Training & workshops"].map((t) => <span key={t} className="flex items-center gap-12">{t}<Icon name="leaf" className="size-4 text-gold" /></span>)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
