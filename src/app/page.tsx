import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { sections } from "@/components/Sections";
import { Button } from "@/components/ui";
import { site } from "@/config/site.config";

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "LocalBusiness", name: site.name, description: site.description, url: site.url, telephone: site.phone, email: site.email, areaServed: site.areas, address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region }, sameAs: site.social.map((s) => s.href) };
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <Header />
      <main id="main"><div id="top" />{site.order.map((id) => { const S = sections[id]; return <S key={id} />; })}</main>
      <Footer />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 bg-bg p-3 shadow-soft sm:hidden">
        <Button href={`tel:${site.phone.replace(/\D/g, "")}`}>Call</Button>
        <Button href={site.cta.href} variant="book">{site.cta.book}</Button>
      </div>
    </>
  );
}
