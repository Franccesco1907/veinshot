import { notFound } from "next/navigation";

import { Agreement } from "@/features/landing/components/Agreement";
import { Contact } from "@/features/landing/components/Contact";
import { Hero } from "@/features/landing/components/Hero";
import { Process } from "@/features/landing/components/Process";
import { Questions } from "@/features/landing/components/Questions";
import { SiteFooter } from "@/features/landing/components/SiteFooter";
import { SiteHeader } from "@/features/landing/components/SiteHeader";
import { Solutions } from "@/features/landing/components/Solutions";
import { Work } from "@/features/landing/components/Work";
import { getContent, hasLocale } from "@/features/landing/content";
import { VeinCanvas } from "@/features/vein/VeinCanvas";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { brand, nav, cta, ...sections } = getContent(lang);

  return (
    <>
      <VeinCanvas>
        <SiteHeader locale={lang} brand={brand} nav={nav} cta={cta} />
        <main id="content">
          <Hero content={sections.hero} cta={cta} />
          <Solutions content={sections.solutions} />
          <Work content={sections.work} cta={cta} />
          <Agreement content={sections.agreement} />
          <Process content={sections.process} />
          <Questions content={sections.questions} />
          <Contact content={sections.contact} email={brand.email} />
        </main>
      </VeinCanvas>
      <SiteFooter brand={brand} nav={nav} />
    </>
  );
}
