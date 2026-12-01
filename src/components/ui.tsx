"use client";
import { Link } from "@/router";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export type FormKind = "book" | "therapy" | "coaching" | "organisation" | "school" | "speaking" | "general";
type Ctx = { openForm: (kind?: FormKind) => void; openCrisis: () => void };
export const AppCtx = createContext<Ctx>({ openForm() {}, openCrisis() {} });
export const useApp = () => useContext(AppCtx);

export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return <T ref={ref} style={{ ["--d" as string]: `${delay}ms` }} className={`reveal ${seen ? "in" : ""} ${className}`}>{children}</T>;
}

export function Icon({ name, className = "size-4" }: { name: string; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
    chevron: <path d="M6 9l6 6 6-6" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    bookmark: <path d="M7 4h10v16l-5-3.5L7 20z" />,
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A15 15 0 014 5a1 1 0 011-1z" />,
    pin: <><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
    shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></>,
    video: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3z" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>,
    leaf: <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c3-4 6-7 10-9" />,
    left: <path d="M20 12H4m6-6l-6 6 6 6" />,
    heart: <path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z" />,
    menu: <path d="M4 8h16M4 16h16" />,
    lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>,
    wa: <path d="M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.8-1zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-2z" />,
  };
  return <svg viewBox="0 0 24 24" className={className} aria-hidden {...p}>{paths[name]}</svg>;
}

export function Button({ children, variant = "primary", onClick, className = "", type = "button", icon = true, disabled }: { children: ReactNode; variant?: "primary" | "ghost" | "gold" | "light" | "text"; onClick?: () => void; className?: string; type?: "button" | "submit"; icon?: boolean; disabled?: boolean }) {
  const v = {
    primary: "bg-forest text-ivory hover:bg-deep",
    gold: "bg-gold-light text-deep hover:bg-ivory",
    ghost: "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
    light: "border border-ivory/30 text-ivory hover:bg-ivory hover:text-deep",
    text: "text-forest hover:text-gold-text px-0",
  }[variant];
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.9rem] font-medium tracking-wide transition-all duration-300 disabled:opacity-40 ${v} ${className}`}>
      {children}
      {icon && <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </button>
  );
}

export function SectionHead({ eyebrow, title, children, dark = false }: { eyebrow: string; title: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <Reveal className="max-w-3xl">
      <p className={`eyebrow ${dark ? "!text-gold-light" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-5 font-serif text-[2.5rem] leading-[1.04] sm:text-5xl md:text-6xl lg:text-7xl ${dark ? "text-ivory" : "text-forest"}`}>{title}</h2>
      {children && <p className={`mt-6 max-w-xl text-lg leading-relaxed ${dark ? "text-ivory/70" : "text-muted"}`}>{children}</p>}
    </Reveal>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

export function Modal({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: ReactNode; label: string }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; previous?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal aria-label={label}>
      <div className="absolute inset-0 bg-deep/70 backdrop-blur-sm" style={{ animation: "fade .3s" }} onClick={onClose} />
      <div ref={panel} tabIndex={-1} className="relative pb-[env(safe-area-inset-bottom)] max-h-[92vh] max-h-[92dvh] w-full max-w-2xl overscroll-contain overflow-y-auto rounded-t-[2rem] bg-ivory shadow-2xl outline-none sm:rounded-[2rem]" style={{ animation: "pop .5s cubic-bezier(.2,.8,.2,1)" }}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 grid size-11 bg-ivory place-items-center rounded-full border border-forest/20 text-forest transition hover:bg-forest hover:text-ivory"><Icon name="close" /></button>
        {children}
      </div>
    </div>
  );
}

export function Logo({ light = false, stacked = false }: { light?: boolean; stacked?: boolean }) {
  return (
    <span className={`flex items-center ${stacked ? "flex-col gap-3 text-center" : "gap-2.5 sm:gap-3"}`}>
      <svg viewBox="0 0 40 40" className={`${stacked ? "size-12" : "size-8 sm:size-9"} shrink-0 ${light ? "text-gold-light" : "text-gold"}`} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
        <path d="M20 36V21M20 21c-7 0-12-4-12-12 8 0 12 4 12 12zM20 25c5 0 9-3 9-9-6 0-9 3-9 9z" />
      </svg>
      <span className="leading-none">
        <span className={`block font-serif text-[1.4rem] font-medium tracking-[0.1em] sm:text-[1.65rem] sm:tracking-[0.12em] ${light ? "text-ivory" : "text-forest"}`}>LT MINDS</span>
        <span className={`mt-1 hidden text-[0.5rem] uppercase tracking-[0.2em] min-[400px]:block sm:text-[0.55rem] sm:tracking-[0.28em] ${stacked ? "!block" : ""} ${light ? "text-ivory/75" : "text-muted"}`}>Leading in Transforming Minds</span>
      </span>
    </span>
  );
}

export function PageHeader({ crumb, eyebrow, title, children }: { crumb: string; eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="relative border-b border-gold/30">
      <div className="pointer-events-none absolute inset-0 mx-auto grid max-w-[1500px] grid-cols-4 px-5 md:px-10" aria-hidden>{[0, 1, 2, 3].map((i) => <div key={i} className="border-l border-gold/15 last:border-r" />)}</div>
      <div className="relative mx-auto max-w-[1500px] px-5 pb-16 pt-10 sm:pb-24 md:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
          <Link to="/" className="group inline-flex items-center gap-2 transition hover:text-forest"><Icon name="left" className="size-4 text-gold" />Back to Home</Link>
          <span className="text-gold">/</span><span className="text-forest" aria-current="page">{crumb}</span>
        </nav>
        <p className="eyebrow mask mt-12"><span>{eyebrow}</span></p>
        <h1 className="mt-5 max-w-5xl font-serif text-[clamp(2.8rem,9vw,7.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-forest"><span className="mask"><span>{title}</span></span></h1>
        {children && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-muted" style={{ animation: "fade 1.2s .4s both" }}>{children}</div>}
      </div>
    </header>
  );
}
