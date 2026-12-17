"use client";
import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { useState, type ButtonHTMLAttributes, type ReactNode } from "react";

const variants = { primary: "bg-primary border-accent/60", accent: "bg-accent border-accent", book: "bg-book border-book" };
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants; href?: string; arrow?: boolean };
export function Button({ variant = "primary", href, arrow, children, className = "", ...rest }: BtnProps) {
  const cls = `shadow-soft inline-flex min-h-12 items-center justify-center gap-4 rounded-full border text-white transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 ${arrow ? "py-1 pl-8 pr-1" : "px-8 py-3"} ${variants[variant]} ${className}`;
  const inner = <>{children}{arrow && <span aria-hidden className="grid size-11 place-items-center rounded-full bg-white text-xl text-primary">→</span>}</>;
  return href ? <a href={href} className={cls}>{inner}</a> : <button className={cls} {...rest}>{inner}</button>;
}

/* Tinted fallback sits underneath; a missing file hides the image and reveals it. */
export function Photo({ src, alt, width, height, className = "", priority }: { src: string; alt: string; width: number; height: number; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-linear-to-br from-accent to-primary ${className}`}>
      {failed ? <span role="img" aria-label={alt} className="absolute inset-0" /> : (
        <Image src={src} alt={alt} width={width} height={height} priority={priority} onError={() => setFailed(true)}
          ref={(el) => { if (el?.complete && el.naturalWidth === 0) setFailed(true); }}
          className="absolute inset-0 size-full object-cover" />
      )}
    </div>
  );
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>{children}</motion.div>
    </MotionConfig>
  );
}
