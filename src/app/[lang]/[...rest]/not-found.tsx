"use client";

import { usePathname } from "next/navigation";

import { NotFoundPage } from "@/features/landing/components/NotFoundPage";
import { getExplicitLocale } from "@/features/locale-routing/routing";

export default function NotFound() {
  // not-found boundaries receive no params, so the locale comes from the URL
  return <NotFoundPage locale={getExplicitLocale(usePathname()) ?? "en"} />;
}
