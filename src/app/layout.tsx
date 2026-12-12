import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName} — ${site.title}`, template: `%s · ${site.fullName}` },
  description: site.description,
  keywords: ["AI researcher", "machine learning", "OCR", "graph neural networks", "computer vision", "IIT Mandi", "document intelligence", "multimodal AI", "medical AI"],
  authors: [{ name: site.fullName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: "/", siteName: `${site.fullName} — Research`,
    title: `${site.fullName} — ${site.title}`, description: site.description, locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `${site.fullName} — ${site.title}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0a0a0c" }, { media: "(prefers-color-scheme: light)", color: "#fafafb" }],
  colorScheme: "dark light",
};

const themeInit = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    jobTitle: site.title,
    affiliation: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Mandi" },
    url: site.url,
    sameAs: Object.values(site.links).filter(Boolean),
    knowsAbout: ["Optical character recognition", "Graph neural networks", "Computer vision", "Machine learning systems"],
  };
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
