"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site.config";
import { Button } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) < 6 && y > 80) return;
      const down = y > lastY.current && y > 80;
      setHidden(down);
      if (down) setOpen(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open]);
  const links = site.nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line py-4 font-bold hover:text-accent lg:border-0 lg:py-0">{n.label}</a>);
  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-30 transition-transform duration-300 focus-within:translate-y-0 motion-reduce:transition-none ${hidden ? "-translate-y-[120%]" : ""}`} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap pt-3">
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/95 px-4 py-3 text-ink shadow-xl backdrop-blur">
          <a href="#top" aria-label={site.name} className="flex items-center gap-3">
            <img src={site.logo.src} alt="" className="h-10 w-auto" />
            <span className="font-display text-xl font-bold leading-none">Northpeak<span className="block text-xs font-normal text-accent">Roofing</span></span>
          </a>
          <nav aria-label="Main" className="hidden gap-8 lg:flex">{links}</nav>
          <div className="hidden lg:block"><Button href={site.cta.href} variant="book">{site.cta.book}</Button></div>
          <button aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)} className="rounded-xl bg-primary px-4 py-2 text-white lg:hidden">Menu</button>
        </div>
      </div>
    </header>
    <div aria-hidden onClick={() => setOpen(false)} className={`fixed inset-0 z-50 bg-black/60 transition-opacity lg:hidden ${open ? "" : "pointer-events-none opacity-0"}`} />
    <aside id="drawer" inert={!open} className={`fixed inset-y-0 right-0 z-50 flex w-[min(82vw,22rem)] flex-col overflow-y-auto bg-white p-6 text-ink shadow-2xl transition-transform duration-300 motion-reduce:transition-none lg:hidden ${open ? "" : "translate-x-full"}`}>
      <button onClick={() => setOpen(false)} className="mb-6 self-end rounded-xl border border-line px-4 py-2">Close</button>
      <nav aria-label="Mobile" className="flex flex-col">{links}</nav>
      <div className="mt-8 grid gap-3"><Button href={site.cta.href} variant="book">{site.cta.book}</Button><Button href={`tel:${site.phone.replace(/\D/g, "")}`}>{site.phone}</Button></div>
    </aside>
    </>
  );
}
