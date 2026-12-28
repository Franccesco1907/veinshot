import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getContent, hasLocale } from "@/features/landing/content";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[...rest]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: `${getContent(lang).notFound.headline} | Veinshot` };
}

// Any path below /[lang] that no route matched lands here. The localized page
// lives next to this file, so the landing does not download it.
export default function CatchAll() {
  notFound();
}
