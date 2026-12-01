"use client";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import { CrisisModal, FormModal } from "./Dialogs";
import { AppCtx, type FormKind } from "./ui";
import { NAV_START, RouterBridge, navigate, useLocation } from "@/router";

export default function Shell({ children }: { children: ReactNode }) {
  const { path } = useLocation();
  const [form, setForm] = useState<{ open: boolean; kind: FormKind }>({ open: false, kind: "general" });
  const [crisis, setCrisis] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const start = () => setLoading(true);
    window.addEventListener(NAV_START, start);
    return () => window.removeEventListener(NAV_START, start);
  }, []);
  useEffect(() => setLoading(false), [path]);
  useEffect(() => { if (!loading) return; const t = setTimeout(() => setLoading(false), 10000); return () => clearTimeout(t); }, [loading]);
  const ctx = useMemo(() => ({
    openForm: (kind: FormKind = "book") => {
      if (kind === "book") navigate("/book");
      else if (kind === "therapy") navigate("/book?service=individual");
      else if (kind === "coaching") navigate("/book?service=executive");
      else setForm({ open: true, kind });
    },
    openCrisis: () => setCrisis(true),
  }), []);

  return (
    <AppCtx.Provider value={ctx}>
      <RouterBridge />
      <a href="#main" className="fixed left-3 top-3 z-[300] -translate-y-24 rounded-full bg-forest px-5 py-3 text-sm text-ivory shadow-xl transition focus:translate-y-0">Skip to content</a>
      {loading && <div className="route-bar" aria-hidden />}
      <Nav />
      <main id="main" tabIndex={-1} key={path} className="page-in outline-none">{children}</main>
      <Footer hideCta={path === "/book"} />
      <FormModal open={form.open} kind={form.kind} onClose={() => setForm((f) => ({ ...f, open: false }))} />
      <CrisisModal open={crisis} onClose={() => setCrisis(false)} />
    </AppCtx.Provider>
  );
}
