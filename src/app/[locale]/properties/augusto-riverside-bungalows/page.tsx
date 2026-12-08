import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { AugustoOverview } from "@/components/properties/AugustoPages";
import { asLocale, localize } from "@/lib/i18n-content";
import { buildMetadata } from "@/lib/seo";
import { getVacationRental } from "@/lib/content";

const PATH = "/properties/augusto-riverside-bungalows";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const collection = await getVacationRental("cabanas-don-augusto");
  if (!collection) throw new Error("Augusto Riverside Bungalows collection data is missing.");
  return buildMetadata({
    locale,
    path: PATH,
    title: localize(collection.seo?.title, locale),
    description: localize(collection.seo?.description, locale),
    image: collection.images[0]?.src,
  });
}

export default async function AugustoRiversidePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  return <AugustoOverview locale={locale} />;
}
