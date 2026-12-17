import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { site } from "@/config/site.config";
import { fonts } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.hero.title}`,
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: "/", siteName: site.name, type: "website", images: [site.hero.image.src] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const { colors, fonts: f } = site.theme;
  const vars = { ...Object.fromEntries(Object.entries(colors).map(([k, v]) => [`--${k}`, v])), "--display": fonts[f.display], "--body": fonts[f.body] } as CSSProperties;
  return <html lang="en" style={vars} data-scroll-behavior="smooth"><body>{children}</body></html>;
}
