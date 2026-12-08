import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { AugustoBungalowPage } from "@/components/properties/AugustoPages";
import { augustoBungalows, getAugustoBungalow } from "@/data/augusto-riverside-bungalows";
import { routing } from "@/i18n/routing";
import { asLocale, localize } from "@/lib/i18n-content";
import { buildMetadata } from "@/lib/seo";

type Params = { locale: string; bungalow: string };
const COLLECTION_PATH = "/properties/augusto-riverside-bungalows";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => augustoBungalows.map(({ slug }) => ({ locale, bungalow: slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale: rawLocale, bungalow: slug } = await params;
  const bungalow = getAugustoBungalow(slug);
  if (!bungalow) return {};
  const locale = asLocale(rawLocale);
  return buildMetadata({
    locale,
    path: `${COLLECTION_PATH}/${slug}`,
    title: localize(bungalow.seo.title, locale),
    description: localize(bungalow.seo.description, locale),
    image: bungalow.image,
  });
}

export default async function AugustoBungalowRoute({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale, bungalow: slug } = await params;
  const bungalow = getAugustoBungalow(slug);
  if (!bungalow) notFound();
  const locale = asLocale(rawLocale);
  setRequestLocale(locale);
  return <AugustoBungalowPage locale={locale} slug={bungalow.slug} />;
}
