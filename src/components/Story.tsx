"use client";
import { motion, MotionConfig } from "framer-motion";
import { useState } from "react";
import { site } from "@/config/site.config";
import { Photo } from "./ui";

/* One photo laid like shingles: six courses drop into place from the eave upward. */
export function Gallery() {
  const g = site.gallery;
  return (
    <section id="gallery" className="overflow-hidden py-24">
      <div className="wrap">
        <h2>{g.title}</h2>
        <p className="mb-10 mt-3 text-muted">{g.text}</p>
        <MotionConfig reducedMotion="user">
          <motion.div role="img" aria-label={g.image.alt} initial="off" whileInView="on" viewport={{ once: true, amount: 0.5 }} className="flex aspect-[16/10] flex-col">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.div key={i} variants={{ off: { opacity: 0, x: i % 2 ? 90 : -90, y: -30 }, on: { opacity: 1, x: 0, y: 0 } }}
                transition={{ delay: (5 - i) * 0.22, duration: 0.6 }} className="flex-1 border-b-2 border-overlay/40"
                style={{ backgroundImage: `url(${g.image.src}), linear-gradient(135deg, var(--accent), var(--primary))`, backgroundSize: "100% 600%", backgroundPosition: `0 ${i * 20}%` }} />
            ))}
          </motion.div>
        </MotionConfig>
      </div>
    </section>
  );
}

export function Report() {
  const r = site.report, [on, setOn] = useState(1), pin = r.pins[on];
  return (
    <section id="report" className="wrap py-24">
      <h2>{r.title}</h2>
      <p className="mb-10 mt-3 text-muted">{r.text}</p>
      <div className="grid items-center gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="relative">
          <Photo {...r.image} className="aspect-[4/3] rounded-3xl" />
          {r.pins.map((q, i) => (
            <button key={q.name} aria-label={q.name} aria-pressed={on === i} onClick={() => setOn(i)} style={{ left: `${q.x}%`, top: `${q.y}%` }}
              className={`absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white font-bold text-white ${on === i ? "scale-125 bg-accent" : "bg-primary"}`}>{i + 1}</button>
          ))}
        </div>
        <div aria-live="polite" className="rounded-3xl border border-line bg-surface p-8">
          <p className="font-bold text-accent">{pin.level}</p>
          <h3 className="mt-2 text-3xl">{pin.name}</h3>
          <p className="mt-4 text-lg text-muted">{pin.text}</p>
        </div>
      </div>
    </section>
  );
}
