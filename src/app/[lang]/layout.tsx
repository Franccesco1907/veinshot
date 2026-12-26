import type { Metadata, Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { notFound } from "next/navigation";

import { getContent, hasLocale, locales } from "@/features/landing/content";

import "../globals.css";

const sofiaSans = Sofia_Sans({
  variable: "--font-sofia-sans",
  subsets: ["latin"],
});

const sofiaSansExtraCondensed = Sofia_Sans_Extra_Condensed({
  variable: "--font-sofia-sans-extra-condensed",
  subsets: ["latin"],
  weight: "900",
});

export const viewport: Viewport = {
  themeColor: "#42071b",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { meta } = getContent(lang);
  const path = lang === "en" ? "/" : `/${lang}`;

  return {
    metadataBase: new URL("https://veinshot.com"),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: {
        en: "/",
        es: "/es",
        "x-default": "/",
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: path,
      siteName: "Veinshot",
      locale: lang === "en" ? "en_US" : "es_419",
      type: "website",
      images: [{ url: meta.ogImage, width: 1200, height: 630, alt: meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { meta, nav } = getContent(lang);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Veinshot",
    url: "https://veinshot.com",
    logo: "https://veinshot.com/og-en.png",
    email: "hello@veinshot.com",
    description: meta.description,
  };

  return (
    <html lang={lang} className={`${sofiaSans.variable} ${sofiaSansExtraCondensed.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-full focus:bg-bone focus:px-6 focus:py-3 focus:font-semibold focus:text-wine"
        >
          {nav.skipLabel}
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
