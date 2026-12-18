"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site.config";
import { Button } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const lastY = useRef(0);
  const tel = `tel:${site.phone.replace(/\D/g, "")}`;
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - lastY.current) < 6 && y > 80) return;
      const down = y > lastY.current && y > 80;
      setHidden(down);
      if (down) setOpen(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open]);
  const mobileLinks = site.nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line py-4 font-bold hover:text-accent">{n.label}</a>);
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 text-white transition duration-300 ${hidden ? "-translate-y-full" : ""} ${solid ? "bg-primary/95 shadow-xl backdrop-blur" : ""}`}>
        <div className={`hidden border-b border-white/15 text-sm transition-all lg:block ${solid ? "h-0 overflow-hidden border-0" : "h-10"}`}>
          <div className="wrap flex h-10 items-center justify-between">
            <p className="text-white/80">Free roof inspections · {site.hours}</p>
            <a href={tel} className="font-bold hover:text-accent">{site.phone}</a>
          </div>
        </div>
        <div className="wrap flex h-20 items-center justify-between gap-6">
          <a href="#top" aria-label={site.name} className="flex items-center gap-3">
            <img src="/images/logo-light.svg" alt="" className="h-10 w-auto" />
            <span className="font-display text-xl font-bold leading-none">Northpeak<span className="block text-xs font-normal tracking-widest text-accent">ROOFING</span></span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {site.nav.map((n) => <a key={n.href} href={n.href} className="group relative py-2 font-bold">{n.label}<span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-accent transition group-hover:scale-x-100" /></a>)}
          </nav>
          <div className="hidden lg:block"><Button href={site.cta.href} variant="accent">{site.cta.book}</Button></div>
          <button aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)} className="rounded-xl border border-white/40 px-4 py-2 font-bold lg:hidden">Menu</button>
        </div>
      </header>
      <div aria-hidden onClick={() => setOpen(false)} className={`fixed inset-0 z-50 bg-black/60 transition-opacity lg:hidden ${open ? "" : "pointer-events-none opacity-0"}`} />
      <aside id="drawer" inert={!open} className={`fixed inset-y-0 right-0 z-50 flex w-[min(82vw,22rem)] flex-col overflow-y-auto bg-white p-6 text-ink shadow-2xl transition-transform duration-300 motion-reduce:transition-none lg:hidden ${open ? "" : "translate-x-full"}`}>
        <button onClick={() => setOpen(false)} className="mb-6 self-end rounded-xl border border-line px-4 py-2">Close</button>
        <nav aria-label="Mobile" className="flex flex-col">{mobileLinks}</nav>
        <div className="mt-8 grid gap-3"><Button href={site.cta.href} variant="accent">{site.cta.book}</Button><Button href={tel}>{site.phone}</Button></div>
      </aside>
    </>
  );
}
