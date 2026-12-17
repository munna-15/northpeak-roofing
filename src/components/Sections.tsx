import type { ReactNode } from "react";
import { FaClock, FaEnvelope, FaPhone } from "react-icons/fa6";
import { site, type SectionId } from "@/config/site.config";
import { Cta, Features, Hero, Materials, Process, Gallery, Included, RoofCheck, Solutions, Stats } from "./Premium";
import { ContactForm } from "./ContactForm";

const Title = ({ children }: { children: ReactNode }) => <h2 className="mb-10 text-center">{children}</h2>;
const card = "shadow-soft rounded-2xl bg-bg text-ink";
function Faq() {
  return (
    <section className="bg-surface py-24"><div className="wrap !max-w-4xl">
      <Title>{site.faq.title}</Title>
      {site.faq.items.map((f) => <details key={f.q} className={`${card} mb-4 px-6 py-5`}><summary className="cursor-pointer text-lg font-bold">{f.q}</summary><p className="mt-3 text-muted">{f.a}</p></details>)}
    </div></section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap grid gap-12 py-24 lg:grid-cols-2">
      <div>
        <h2>{site.contact.title}</h2>
        <span aria-hidden className="my-6 block h-1 w-24 rounded-full bg-accent" />
        <p className="max-w-xl text-lg leading-relaxed text-muted">{site.contact.intro}</p>
        <address className="mt-8 grid gap-4 not-italic">
          {[
            { Icon: FaPhone, label: site.contact.info.phone, value: site.phone, href: `tel:${site.phone.replace(/\D/g, "")}` },
            { Icon: FaEnvelope, label: site.contact.info.email, value: site.email, href: `mailto:${site.email}` },
            { Icon: FaClock, label: site.contact.info.hours, value: site.hours },
          ].map(({ Icon, label, value, href }) => (
            <div key={label} className="group flex items-center gap-5 rounded-2xl border border-line bg-bg p-5 shadow-[0_2px_16px] shadow-accent/25 transition hover:-translate-y-0.5 hover:border-accent">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-xl text-white transition group-hover:bg-accent"><Icon /></span>
              <div className="min-w-0">
                <p className="text-sm text-muted">{label}</p>
                {href ? <a href={href} className="break-words text-lg font-bold hover:underline">{value}</a> : <p className="font-bold">{value}</p>}
              </div>
            </div>
          ))}
        </address>
        <h3 className="mt-8 text-xl">{site.map.title}</h3>
        <p className="mt-2 text-muted">{site.areas.join(", ")}</p>
        <iframe title={`Map of ${site.map.query}`} src={`https://www.google.com/maps?q=${encodeURIComponent(site.map.query)}&z=${site.map.zoom}&output=embed`} loading="lazy" className="mt-4 h-64 w-full rounded-2xl border-0" />
      </div>
      <ContactForm />
    </section>
  );
}

export const sections: Record<SectionId, () => ReactNode> = { hero: Hero, stats: Stats, features: Features, solutions: Solutions, check: RoofCheck, included: Included, gallery: Gallery, materials: Materials, process: Process, faq: Faq, contact: Contact, cta: Cta };
