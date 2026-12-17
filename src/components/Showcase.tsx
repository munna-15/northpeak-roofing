"use client";
import { useState } from "react";
import { site } from "@/config/site.config";
import { Photo } from "./ui";

export function System() {
  const s = site.system, [on, setOn] = useState(1);
  return (
    <section id="system" className="bg-primary py-24 text-white">
      <div className="wrap">
        <h2 className="text-center">{s.title}</h2>
        <p className="mb-14 mt-4 text-center text-lg text-white/75">{s.text}</p>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div aria-hidden className="mx-auto w-full max-w-xl py-6">
            {s.layers.map((l, i) => (
              <div key={l.name} onClick={() => setOn(i)} style={{ clipPath: "polygon(50% 0,100% 62%,100% 100%,50% 40%,0 100%,0 62%)", zIndex: s.layers.length - i }}
                className={`relative -mt-24 h-40 cursor-pointer transition duration-500 first:mt-0 motion-reduce:transition-none ${on === i ? "-translate-y-3 bg-accent" : i % 2 ? "bg-white/30" : "bg-white/50"}`} />
            ))}
          </div>
          <ul className="space-y-3">
            {s.layers.map((l, i) => (
              <li key={l.name}>
                <button aria-expanded={on === i} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} className={`w-full rounded-2xl border p-5 text-left transition ${on === i ? "border-accent bg-white text-ink" : "border-white/20"}`}>
                  <span className="text-xl font-bold">{l.name}</span>
                  {on === i && <span className="mt-2 block text-muted">{l.text}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const p = site.projects, [pos, setPos] = useState(50);
  const tag = "shadow-soft pointer-events-none absolute top-4 rounded-full bg-primary px-5 py-2 font-bold text-white";
  return (
    <section id="projects" className="wrap py-24 text-center">
      <h2>{p.title}</h2>
      <p className="mb-10 mt-4 text-muted">{p.text}</p>
      <div className="shadow-soft relative mx-auto aspect-[4/3] max-w-6xl overflow-hidden rounded-3xl md:aspect-video">
        <Photo {...p.after} className="!absolute inset-0" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><Photo {...p.before} className="!absolute inset-0 grayscale" /></div>
        <span aria-hidden className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }} />
        <span aria-hidden className="shadow-soft pointer-events-none absolute top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-xl text-white" style={{ left: `${pos}%` }}>↔</span>
        <span className={`${tag} left-4`}>{p.beforeLabel}</span><span className={`${tag} right-4`}>{p.afterLabel}</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label={p.label} className="peer absolute inset-0 size-full cursor-ew-resize opacity-0" />
        <span aria-hidden className="pointer-events-none absolute inset-2 hidden rounded-2xl border-4 border-accent peer-focus-visible:block" />
      </div>
    </section>
  );
}
