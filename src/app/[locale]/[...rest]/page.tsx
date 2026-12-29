import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

/** unknown addresses inside a locale get the site's own 404 page (not-found.tsx) in the right language */
export default async function CatchAll({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  notFound();
}
