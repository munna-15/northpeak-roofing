import type { ReactNode } from "react";
import { FaEnvelope, FaFacebook, FaInstagram, FaPhone, FaTiktok } from "react-icons/fa6";
import { site } from "@/config/site.config";
import { Button } from "./ui";

const icons = { instagram: FaInstagram, facebook: FaFacebook, tiktok: FaTiktok };
const link = "text-white/75 transition hover:text-accent";
const Column = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h2 className="!text-lg">{title}</h2>
    <span aria-hidden className="mb-5 mt-3 block h-0.5 w-10 bg-accent" />
    <ul className="space-y-3">{children}</ul>
  </div>
);

export function Footer() {
  const f = site.footer;
  return (
    <footer className="bg-linear-to-b from-primary from-30% to-overlay pb-28 pt-14 text-white sm:pb-8">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_1fr_1.2fr]">
          <div>
            <span className="inline-block rounded-2xl bg-white p-3"><img src={site.logo.src} alt="" className="h-14 w-auto" /></span>
            <p className="mt-5 text-xl font-bold">{site.name}</p>
            <p className="mt-2 text-white/75">{f.tagline}</p>
            <ul className="mt-6 flex gap-3">
              {site.social.map((s) => { const Icon = icons[s.icon]; return <li key={s.icon}><a href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full border border-white/25 transition hover:-translate-y-1 hover:border-accent hover:bg-accent"><Icon aria-hidden className="size-5" /></a></li>; })}
            </ul>
          </div>
          <nav aria-label="Footer">
            <Column title={f.linksTitle}>{site.nav.map((n) => <li key={n.href}><a className={link} href={n.href}>{n.label}</a></li>)}</Column>
          </nav>
          <Column title={f.servicesTitle}>{site.services.items.map((s) => <li key={s.title}><a className={link} href="#services">{s.title}</a></li>)}</Column>
          <Column title={f.contactTitle}>
            <li className="flex gap-3"><FaPhone aria-hidden className="mt-1 shrink-0 text-accent" /><a className={link} href={`tel:${site.phone.replace(/\D/g, "")}`}>{site.phone}</a></li>
            <li className="flex gap-3"><FaEnvelope aria-hidden className="mt-1 shrink-0 text-accent" /><a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="pt-3"><Button href={site.cta.href} variant="accent">{site.cta.quote}</Button></li>
          </Column>
        </div>
        <p className="mt-12 border-t border-white/15 pt-6 text-center text-sm text-white/60">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
