"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { FiCamera, FiCheck, FiFileText, FiClock, FiMapPin, FiSearch, FiShield, FiTool } from "react-icons/fi";
import { site } from "@/config/site.config";
import { Button, Photo } from "./ui";

const tel = `tel:${site.phone.replace(/\D/g, "")}`;

/* Background drifts slower than the page; switched off for reduced motion. */
function Parallax({ image, priority, from }: { image: typeof site.hero.image; priority?: boolean; from: "top" | "enter" }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: from === "top" ? ["start start", "end start"] : ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], from === "top" ? ["0%", "22%"] : ["-18%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  return (
    <div ref={ref} className="absolute inset-0 -z-20 overflow-hidden">
      <motion.div style={still ? undefined : { y, scale }} className={`absolute inset-x-0 ${from === "top" ? "inset-y-0" : "-inset-y-[20%]"}`}>
        <Photo {...image} priority={priority} className="!absolute inset-0" />
      </motion.div>
    </div>
  );
}

export function Hero() {
  const h = site.hero;
  return (
    <section className="relative isolate flex min-h-[92svh] items-end text-white">
      <Parallax image={h.image} from="top" priority />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-overlay/90 via-overlay/55 to-overlay/10" />
      <div className="wrap grid items-end gap-10 pb-28 pt-44 md:pb-32 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h1 className="max-w-2xl text-[2.5rem] leading-[1.05] md:text-6xl">{h.title}</h1>
          <p className="mt-6 max-w-lg text-lg text-white/85 md:text-xl">Repairs, replacements and inspections for homes and businesses across {site.city}, with a written quote before any work starts.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.cta.href} variant="accent">{site.cta.quote}</Button>
            <a href={tel} className="inline-flex min-h-12 items-center rounded-full border border-white/50 px-8 font-bold backdrop-blur transition hover:bg-white hover:text-ink">Call {site.phone}</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-bold">
            {["Written quotes", "Photo-documented work", `Open ${site.hours}`].map((t) => <li key={t} className="flex items-center gap-2"><FiCheck aria-hidden className="text-accent" />{t}</li>)}
          </ul>
        </div>
        <aside className="hidden rounded-3xl border border-white/25 bg-white/10 p-8 backdrop-blur-md lg:block">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">What a first visit looks like</p>
          <ol className="mt-5 space-y-4 text-lg">
            {["We inspect your roof", "We photograph any problem areas", "You get a written quote"].map((t, i) => <li key={t} className="flex gap-4"><span className="font-display font-bold text-accent">0{i + 1}</span>{t}</li>)}
          </ol>
        </aside>
      </div>
    </section>
  );
}

const statIcons = [FiSearch, FiMapPin, FiClock, FiFileText];

export function Stats() {
  return (
    <div className="wrap relative z-10 -mt-14 md:-mt-16">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line shadow-2xl ring-1 ring-line lg:grid-cols-4">
        {site.stats.map((s, i) => {
          const Icon = statIcons[i];
          return (
            <li key={s.label} className="flex flex-col gap-4 bg-bg p-5 sm:flex-row sm:items-center sm:gap-5 md:p-8">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/10 text-2xl text-accent md:size-14"><Icon aria-hidden /></span>
              <div>
                <p className="font-display text-3xl font-bold leading-none text-primary md:text-4xl">{s.value}</p>
                <p className="mt-1.5 text-sm leading-snug text-muted">{s.label}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Story() {
  const t = site.story;
  return (
    <section id="about" className="wrap grid items-center gap-14 py-28 lg:grid-cols-2">
      <div className="relative pb-10 pr-10">
        <div aria-hidden className="absolute bottom-0 right-0 size-3/4 rounded-3xl bg-accent" />
        <Photo {...t.image} className="relative aspect-[4/5] w-full rounded-3xl shadow-2xl" />
      </div>
      <div>
        <p className="font-bold uppercase tracking-widest text-accent">{t.kicker}</p>
        <h2 className="mt-3">{t.title}</h2>
        {t.paragraphs.map((p) => <p key={p} className="mt-5 text-lg leading-relaxed text-muted">{p}</p>)}
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {t.values.map(([name, text]) => <li key={name} className="border-t-2 border-accent pt-4"><h3 className="text-xl">{name}</h3><p className="mt-1 text-sm text-muted">{text}</p></li>)}
        </ul>
        <Button href="#contact" variant="accent" className="mt-10">{t.button}</Button>
      </div>
    </section>
  );
}

export function Included() {
  const c = site.included;
  return (
    <section id="included" className="bg-primary py-[calc(7rem+5vw)] text-white [clip-path:polygon(0_5vw,100%_0,100%_calc(100%-5vw),0_100%)]">
      <div className="wrap">
        <h2>{c.title}</h2>
        <p className="mt-4 max-w-xl text-lg text-white/75">{c.text}</p>
        <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
          {c.items.map(([name, why]) => (
            <li key={name} className="flex gap-5 border-t border-white/15 py-7">
              <FiCheck aria-hidden className="mt-1 size-7 shrink-0 text-accent" />
              <div><h3 className="text-xl">{name}</h3><p className="mt-2 text-white/70">{why}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Gallery() {
  const g = site.gallery;
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = (n: number) => ({ src: `/images/gallery/${n + 1}.jpg`, alt: g.captions[n], width: 1200, height: 900 });
  return (
    <section id="projects" className="wrap py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2>{g.title}</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">{g.text}</p>
        </div>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {g.captions.map((c, n) => (
          <li key={c}>
            <button onClick={() => { setActive(n); dialog.current?.showModal(); }} className="group block w-full overflow-hidden rounded-3xl bg-surface text-left shadow-xl">
              <span className="block overflow-hidden"><Photo {...photo(n)} className="aspect-[4/3] w-full transition duration-700 group-hover:scale-105" /></span>
              <span className="block p-5 text-lg font-bold">{c}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} className="m-auto w-[min(92vw,44rem)] rounded-3xl bg-primary p-3 text-white backdrop:bg-black/85">
        <Photo key={active} {...photo(active)} className="aspect-[4/3] max-h-[75svh] w-full rounded-2xl" />
        <div className="flex items-center justify-between gap-4 p-3"><p className="font-bold">{g.captions[active]}</p><button className="rounded-full border border-white/40 px-5 py-2">Close</button></div>
      </dialog>
    </section>
  );
}

type IconProps = { className?: string };
const roofIcon = (d: string) => function RoofIcon({ className }: IconProps) {
  return <svg aria-hidden viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={d} /></svg>;
};
const HouseRoof = roofIcon("M4 32L32 8l28 24M12 30v26h40V30M42 17v-7h8v14M17 32l15-13 15 13M25 56V42h14v14");
const FlatRoof = roofIcon("M6 18h52v8H6zM10 26v30h44V26M16 18v-6h14v6M38 18v-4h10v4M18 36h8M38 36h8M26 56V44h12v12");
const solutionIcons = { home: HouseRoof, building: FlatRoof };

export function Solutions() {
  const s = site.solutions;
  return (
    <section id="services" className="overflow-hidden pb-24 pt-10">
      <div className="wrap text-center">
        <h2>{s.title}</h2>
        <hr className="mx-auto my-6 w-80 max-w-full border-line" />
        <p className="mx-auto max-w-4xl text-lg leading-loose text-muted">{s.text}</p>
      </div>
      <div className="mt-16 grid gap-10 px-4 lg:grid-cols-2 lg:gap-24 lg:px-0">
        {s.cards.map((c, i) => {
          const Icon = solutionIcons[c.icon];
          return (
            <article key={c.title} className={`group shadow-soft flex flex-col rounded-[2.5rem] p-7 transition-transform duration-500 motion-reduce:transition-none md:p-12 ${i % 2 ? "lg:rounded-r-none lg:pr-[5vw] lg:hover:-translate-x-4" : "lg:rounded-l-none lg:pl-[5vw] lg:hover:translate-x-4"}`}>
              <div className="flex items-start justify-between">
                <Icon aria-hidden className="size-28 text-accent transition-transform duration-500 group-hover:-translate-y-3" />
                <span aria-hidden className={`grid size-20 place-items-center rounded-full text-5xl text-white transition-all duration-700 motion-reduce:transition-none md:size-24 bg-primary group-hover:bg-accent group-hover:-translate-x-4`}>
                  <svg viewBox="0 0 48 48" fill="currentColor" className={`size-3/5 transition-transform duration-700 motion-reduce:transition-none group-hover:-rotate-[270deg]`}>
                    <path d="M42 8V42H8V36C17 36 24 33 28 30L7 9L12 4L33 25C35 21 36 15 36 8Z" />
                  </svg>
                </span>
              </div>
              <h3 className="mt-12 text-3xl">{c.title}</h3>
              <hr className="my-4 w-48 border-t-2 border-accent" />
              <p className="text-lg leading-relaxed text-muted">{c.text}</p>
              <ul className="mb-10 mt-8 grow space-y-6">
                {c.points.map((p) => <li key={p} className="flex items-center gap-6 text-lg font-bold"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-2xl text-white"><FiCheck aria-hidden /></span>{p}</li>)}
              </ul>
              <Button href={site.cta.href} variant="accent" className="self-center text-lg"><span aria-hidden>➤</span>{c.button}</Button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function RoofCheck() {
  const c = site.check;
  const [picked, setPicked] = useState<string[]>([]);
  const score = c.signs.filter((s) => picked.includes(s.label)).reduce((n, s) => n + s.weight, 0);
  const result = c.results[score === 0 ? 0 : score < 4 ? 1 : 2];
  return (
    <section id="check" className="wrap py-28">
      <h2>{c.title}</h2>
      <p className="mt-4 text-lg text-muted">{c.text}</p>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid content-start gap-3 sm:grid-cols-2">
          {c.signs.map((s) => {
            const on = picked.includes(s.label);
            return (
              <button key={s.label} aria-pressed={on} onClick={() => setPicked(on ? picked.filter((p) => p !== s.label) : [...picked, s.label])}
                className={`rounded-2xl border p-5 text-left font-bold transition ${on ? "border-accent bg-accent text-white" : "border-line hover:border-accent"}`}>{s.label}</button>
            );
          })}
        </div>
        <div aria-live="polite" className="flex flex-col rounded-3xl bg-primary p-8 text-white">
          <div aria-hidden className="mb-6 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full bg-accent transition-all duration-500" style={{ width: `${Math.min(100, score * 14)}%` }} /></div>
          <h3 className="text-3xl">{result.title}</h3>
          <p className="my-4 grow text-white/80">{result.text}</p>
          <Button href={site.cta.href} variant="accent">{site.cta.book}</Button>
        </div>
      </div>
    </section>
  );
}

export function Materials() {
  const m = site.materials;
  return (
    <section className="py-28">
      <div className="wrap">
        <h2>{m.title}</h2>
        <p className="mt-4 text-lg text-muted">{m.text}</p>
        <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-bg">
          <table className="w-full min-w-[40rem] text-left">
            <thead className="bg-primary text-white"><tr>{m.columns.map((h) => <th key={h} className="p-5">{h}</th>)}</tr></thead>
            <tbody>{m.rows.map((r) => <tr key={r[0]} className="border-t border-line transition hover:bg-surface">{r.map((v, i) => <td key={v} className={`p-5 ${i ? "text-muted" : "font-bold"}`}>{v}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const stepIcons = [FiSearch, FiFileText, FiTool, FiCheck];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  return (
    <section className="bg-surface py-28">
      <div className="wrap !max-w-6xl">
        <h2 className="text-center">{site.process.title}</h2>
        <ol ref={ref} className="relative mt-16 space-y-10">
          <span aria-hidden className="absolute inset-y-0 left-6 w-1 rounded-full bg-line md:left-1/2 md:-translate-x-1/2" />
          <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="absolute inset-y-0 left-6 w-1 origin-top rounded-full bg-accent md:left-1/2 md:-ml-0.5" />
          {site.process.steps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <li key={s.title} className="relative md:grid md:grid-cols-2 md:gap-28">
                <span aria-hidden className="absolute left-0 top-6 z-10 grid size-13 place-items-center rounded-full border-4 border-surface bg-primary text-xl text-white md:left-1/2 md:-translate-x-1/2"><Icon /></span>
                <div className={`ml-18 rounded-3xl bg-bg p-8 shadow-xl md:ml-0 ${i % 2 ? "md:col-start-2" : "md:text-right"}`}>
                  <p className="font-bold text-accent">Step {i + 1}</p>
                  <h3 className="mt-2 text-3xl">{s.title}</h3>
                  <p className="mt-3 text-lg text-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Cta() {
  const c = site.finalCta;
  return (
    <section className="relative isolate flex min-h-[40rem] items-center overflow-hidden text-center text-white lg:min-h-[54rem]">
      <Parallax image={c.image} from="enter" />
      <div className="absolute inset-0 -z-10 bg-overlay/70" />
      <svg aria-hidden viewBox="0 0 1440 130" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-px h-16 w-full text-bg md:h-44">
        <path fill="currentColor" d="M0 0H1440V130C1220 130 1000 110 840 92L600 50C420 18 220 0 0 0Z" />
      </svg>
      <svg aria-hidden viewBox="0 0 1440 130" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-14 w-full text-primary md:h-32">
        <path fill="currentColor" d="M0 0C220 0 420 18 600 50L1100 130H0Z" />
      </svg>
      <div className="wrap !max-w-4xl py-32 md:py-48">
        <h2>{c.title}</h2>
        <p className="mx-auto my-6 max-w-2xl text-lg">{c.text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href={site.cta.href} variant="accent">{c.button}</Button>
          <Button href={tel}>{site.phone}</Button>
        </div>
      </div>
    </section>
  );
}
