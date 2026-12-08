import { getTranslations } from "next-intl/server";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { augustoBungalows, augustoCollection, getAugustoBungalow, type AugustoBungalowSlug } from "@/data/augusto-riverside-bungalows";
import { asLocale, localize } from "@/lib/i18n-content";
import { breadcrumbSchema } from "@/lib/structured-data";
import { whatsappUrl } from "@/lib/whatsapp";
import { getVacationRental } from "@/lib/content";
import { absoluteUrl, localizedPath } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Reveal } from "@/components/animations/Reveal";
import { MediaGallery } from "@/components/gallery/MediaGallery";
import { AmenityList } from "@/components/properties/AmenityList";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ButtonLink } from "@/components/ui/Button";
import { FactsBar, type Fact } from "@/components/ui/FactsBar";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Paragraphs } from "@/components/ui/Paragraphs";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhatsAppIcon } from "@/components/whatsapp/WhatsAppIcon";

const COLLECTION_PATH = augustoCollection.path;

function formatAugustoLocation(location: { city: string; region?: string | null; country: string }) {
  return [location.city, location.region, location.country].filter(Boolean).join(", ");
}

export async function AugustoOverview({ locale: rawLocale }: { locale: string }) {
  const locale = asLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: "augusto" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const tAmenities = await getTranslations({ locale, namespace: "amenities" });
  const collectionData = await getVacationRental("cabanas-don-augusto");
  if (!collectionData) throw new Error("Augusto Riverside Bungalows collection data is missing.");
  const collectionImage = collectionData.images[0] ?? null;
  const collectionName = collectionData.name;
  const locationLabel = formatAugustoLocation(collectionData.location);
  const locationText = t("overview.locationText", {
    name: collectionName,
    city: collectionData.location.city,
    region: collectionData.location.region,
    country: collectionData.location.country,
    distance: augustoCollection.location.distanceFromLaFortunaKm,
    driveTime: augustoCollection.location.drivingTimeMinutes,
  });
  const inquiryHref = `/about-contact?topic=stay&message=${encodeURIComponent(t("overview.inquiryMessage"))}#contact`;

  return (
    <>
      <section className="bg-[#1A2E35] pb-16 pt-[calc(5.5rem+2rem)] text-ivory sm:pb-24 sm:pt-36">
        <div className="container-site">
          <Breadcrumbs
            label={t("common.breadcrumb")}
            items={[
              { name: nav("home"), href: "/" },
              { name: nav("vacationRentals"), href: "/vacation-rentals" },
              { name: collectionName },
            ]}
          />
          <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal variant="fade">
                <p className="eyebrow text-sage">{t("overview.eyebrow")}</p>
                <h1 className="mt-6 font-display text-[clamp(3.5rem,8vw,6.75rem)] font-light leading-[0.9] tracking-[-0.06em]">
                  {collectionName}
                </h1>
                <p className="mt-5 max-w-lg font-display text-2xl font-light italic leading-snug text-ivory/75 sm:text-3xl">
                  {t("overview.subtitle")}
                </p>
              </Reveal>
              <Reveal delay={140}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <ButtonLink href="#bungalows" variant="light" arrow>{t("overview.bungalowsTitle")}</ButtonLink>
                  <ButtonLink href={inquiryHref} variant="outline-light" arrow>{t("overview.availabilityCta")}</ButtonLink>
                </div>
              </Reveal>
            </div>
            <Reveal variant="mask" className="lg:col-span-6 lg:col-start-7">
              <MediaFrame
                image={collectionImage}
                locale={locale}
                ratio="16 / 10"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                zoom={false}
                tone="sage"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-mist">{t("overview.eyebrow")}</p>
            <span aria-hidden="true" className="mt-8 inline-flex size-12 items-center justify-center rounded-full border border-line text-ink">
              <ArrowDown className="size-4" strokeWidth={1.3} />
            </span>
          </div>
          <div className="lg:col-span-7 lg:col-start-5">
            <Paragraphs text={localize(collectionData.description, locale)} className="text-lede leading-relaxed text-charcoal/90" />
          </div>
        </div>
      </section>

      <section id="bungalows" className="section-y scroll-mt-24 bg-sand/45">
        <div className="container-site">
          <div className="grid gap-8 sm:grid-cols-2 sm:items-end">
            <div>
              <p className="eyebrow text-mist">{t("overview.eyebrow")}</p>
              <h2 className="mt-4 max-w-2xl text-display-lg">{t("overview.bungalowsTitle")}</h2>
            </div>
            <p className="max-w-md text-mist sm:justify-self-end">{t("overview.bungalowsLede")}</p>
          </div>
          <ul className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {augustoBungalows.map((bungalow, index) => {
              const name = bungalow.name;
              const jacuzziAmenity = bungalow.slug === "hummingbird"
                ? "treetopJacuzzi"
                : "privateJacuzzi";
              const image = {
                src: bungalow.image,
                alt: bungalow.imageAlt,
              };
              return (
                <Reveal as="li" key={bungalow.slug} delay={index * 100} className="group">
                  <Link href={`${COLLECTION_PATH}/${bungalow.slug}`} className="block">
                    <div className="relative overflow-hidden">
                      <MediaFrame
                        image={image}
                        locale={locale}
                        ratio="4 / 5"
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        zoom={false}
                        tone="sage"
                      />
                    </div>
                    <p className="eyebrow mt-6 text-mist">{collectionName}</p>
                    <h3 className="mt-2 text-display-md transition-colors duration-300 group-hover:text-mist">{name}</h3>
                    <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-mist">
                      {localize(bungalow.summary, locale)}
                    </p>
                    <p className="mt-4 text-[0.8125rem] text-mist">
                      {t("common.facts.guestsValue", { count: bungalow.maxGuests })}
                      {bungalow.bedrooms !== null && (
                        <>
                          {" · "}
                          {t("common.facts.bedroomsValue", { count: bungalow.bedrooms })}
                        </>
                      )}
                      {" · "}
                      {tAmenities(jacuzziAmenity)}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 border-b border-ink/40 pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors group-hover:border-ink">
                      {t("overview.exploreBungalow")} <ArrowRight aria-hidden="true" className="size-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-mist">{t("overview.eyebrow")}</p>
            <h2 className="mt-4 text-display-lg">{t("overview.sharedTitle")}</h2>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-7 lg:col-start-6">
            {(["riverside", "riverAccess", "privacy", "architecture", "wildlife", "concierge"] as const).map((item) => (
              <li key={item} className="flex items-start gap-4 py-4 text-charcoal">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#1A2E35]" />
                {t(`shared.items.${item}`)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y-sm border-y border-line bg-sand/45">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <p className="eyebrow text-mist">{locationLabel}</p>
            <h2 className="mt-4 text-display-lg">{collectionData.location.city}</h2>
          </div>
          <p className="text-lede leading-relaxed text-charcoal/85 lg:col-span-6 lg:col-start-7">
            {locationText}
          </p>
        </div>
      </section>

      <section className="section-y-sm">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <p className="eyebrow text-mist">{collectionName}</p>
            <h2 className="mt-4 text-display-md">{t("booking.conciergeTitle")}</h2>
          </div>
          <p className="text-lede leading-relaxed text-charcoal/85 lg:col-span-7 lg:col-start-6">
            {t("booking.conciergeText")}
          </p>
        </div>
      </section>

      <section className="section-y bg-[#1A2E35] text-ivory">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-sage">{t("overview.eyebrow")}</p>
            <h2 className="mt-5 max-w-3xl text-display-lg">{t("overview.availabilityTitle")}</h2>
            <p className="mt-5 max-w-xl text-ivory/70">{t("overview.availabilityText")}</p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <ButtonLink href={inquiryHref} variant="light" arrow>{t("overview.availabilityCta")}</ButtonLink>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: nav("home"), path: "/" },
          { name: nav("vacationRentals"), path: "/vacation-rentals" },
          { name: collectionName, path: COLLECTION_PATH },
        ], locale)}
      />
    </>
  );
}

export async function AugustoBungalowPage({
  locale: rawLocale,
  slug,
}: {
  locale: string;
  slug: AugustoBungalowSlug;
}) {
  const locale = asLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: "augusto" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const tAmenities = await getTranslations({ locale, namespace: "amenities" });
  const bungalow = getAugustoBungalow(slug);
  if (!bungalow) return null;
  const collectionData = await getVacationRental("cabanas-don-augusto");
  if (!collectionData) throw new Error("Augusto Riverside Bungalows collection data is missing.");

  const name = bungalow.name;
  const collectionName = collectionData.name;
  const locationLabel = formatAugustoLocation(collectionData.location);
  const locationText = t("common.locationText", {
    name: collectionName,
    city: collectionData.location.city,
    region: collectionData.location.region,
    country: collectionData.location.country,
    distance: augustoCollection.location.distanceFromLaFortunaKm,
    driveTime: augustoCollection.location.drivingTimeMinutes,
  });
  const layoutLabel = bungalow.layout ? tAmenities(bungalow.layout) : null;
  const inquirySlug = `${augustoCollection.slug}-${slug}`;
  const facts: Fact[] = [
    { label: t("common.facts.guests"), value: t("common.facts.guestsValue", { count: bungalow.maxGuests }) },
    ...(bungalow.bedrooms !== null
      ? [{ label: t("common.facts.bedrooms"), value: t("common.facts.bedroomsValue", { count: bungalow.bedrooms }) }]
      : bungalow.bedroomsPendingConfirmation
        ? [{ label: t("common.facts.bedrooms"), value: t("common.facts.pendingConfirmation") }]
        : []),
    { label: t("common.facts.beds"), value: t("common.facts.bedsValue", { count: bungalow.beds }) },
    { label: t("common.facts.bathroom"), value: t("common.facts.bathroomValue", { count: bungalow.fullBathrooms }) },
  ];
  const sleepingArrangements = bungalow.sleepingArrangements.map(({ type, quantity }) =>
    t(`common.sleeping.${type}`, { count: quantity }),
  );
  const galleryImages = bungalow.gallery.map((src) => ({
    src,
    alt: bungalow.galleryAlt,
  }));
  const whatsapp = whatsappUrl(t("booking.inquiryTitle", { name }));
  const otherBungalows = augustoBungalows.filter((other) => other.slug !== slug);
  const propertyPath = `${COLLECTION_PATH}/${slug}`;
  const propertyDescription = localize(bungalow.description, locale);
  const heroImage = {
    src: bungalow.image,
    alt: bungalow.imageAlt,
  };

  return (
    <>
      <section className="pt-10 sm:pt-14">
        <div className="container-site">
          <Breadcrumbs
            label={t("common.breadcrumb")}
            items={[
              { name: nav("home"), href: "/" },
              { name: nav("vacationRentals"), href: "/vacation-rentals" },
              { name: collectionName, href: COLLECTION_PATH },
              { name },
            ]}
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal variant="fade">
                <p className="eyebrow text-mist">{locationLabel}</p>
                <h1 className="mt-5 text-display-xl">{name}</h1>
                <p className="mt-4 font-display text-xl italic text-mist">{localize(bungalow.title, locale)}</p>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-4">
              <p className="text-lede text-mist">{localize(bungalow.summary, locale)}</p>
            </Reveal>
          </div>
        </div>
        <Reveal variant="mask" className="container-site relative mt-12">
          <MediaFrame
            image={heroImage}
            locale={locale}
            ratio="16 / 9"
            sizes="(min-width: 1408px) 1312px, 100vw"
            priority
            zoom={false}
            tone="sage"
          />
        </Reveal>
      </section>

      <section className="section-y-sm">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FactsBar facts={facts} />
            <div className="mt-14">
              <p className="eyebrow text-mist">{collectionName}</p>
              <h2 className="mt-4 text-display-sm">{t("common.overviewTitle")}</h2>
              <Paragraphs text={propertyDescription} className="mt-6 text-lede text-charcoal/90" />
              {sleepingArrangements.length > 0 && (
                <div className="mt-8">
                  <h3 className="eyebrow text-mist">{t("common.sleepingTitle")}</h3>
                  <ul className="mt-3 space-y-2 text-charcoal">
                    {sleepingArrangements.map((arrangement) => <li key={arrangement}>{arrangement}</li>)}
                  </ul>
                </div>
              )}
              {layoutLabel && (
                <div className="mt-8">
                  <h3 className="eyebrow text-mist">{t("common.layoutTitle")}</h3>
                  <p className="mt-3 text-charcoal">{layoutLabel}</p>
                </div>
              )}
            </div>
            <div className="mt-14">
              <h2 className="text-display-sm">{t("common.amenitiesTitle")}</h2>
              <AmenityList amenities={[...bungalow.amenities]} />
            </div>
          </div>
          <div className="space-y-10 lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="text-display-sm">{t("common.guestAccessTitle")}</h2>
              <Paragraphs text={localize(bungalow.guestAccess, locale)} className="mt-5 text-mist" />
            </div>
            <div className="border-t border-line pt-6">
              <p className="eyebrow text-mist">{t("common.locationTitle")}</p>
              <p className="mt-3 leading-relaxed text-charcoal">{locationText}</p>
            </div>
            <div className="border-t border-line pt-6">
              <p className="eyebrow text-mist">{t("booking.conciergeTitle")}</p>
              <p className="mt-3 leading-relaxed text-charcoal">{t("booking.conciergeText")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y-sm bg-sand/45">
        <div className="container-site">
          <h2 className="mb-8 text-display-md">{t("common.gallery")}</h2>
          <MediaGallery images={galleryImages} videos={[]} title={name} />
        </div>
      </section>

      <section id="booking" className="section-y scroll-mt-24 bg-[#1A2E35] text-ivory">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-sage">{collectionName}</p>
            <h2 className="mt-4 text-display-md">{t("booking.title")}</h2>
            <p className="mt-4 max-w-xl text-ivory/70">{t("booking.description")}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            {bungalow.booking.airbnbUrl && (
              <ButtonLink href={bungalow.booking.airbnbUrl} external variant="light" arrow>{t("booking.airbnb")}</ButtonLink>
            )}
            {bungalow.booking.bookingComUrl && (
              <ButtonLink href={bungalow.booking.bookingComUrl} external variant="outline-light" arrow>{t("booking.bookingCom")}</ButtonLink>
            )}
            <ButtonLink href="#inquiry" variant={bungalow.booking.airbnbUrl || bungalow.booking.bookingComUrl ? "outline-light" : "light"} arrow>
              {t("booking.inquiry")}
            </ButtonLink>
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 border border-ivory/45 px-7 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory">
                <WhatsAppIcon className="size-4" />
                {t("booking.whatsapp")}
              </a>
            )}
          </div>
        </div>
      </section>

      <section id="inquiry" className="section-y-sm scroll-mt-24 border-y border-line bg-sand/45">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-mist">{t("booking.title")}</p>
            <h2 className="mt-5 text-display-md">{t("booking.inquiryTitle", { name })}</h2>
            <p className="mt-6 text-mist">{t("booking.inquiryText")}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <InquiryForm subject="rental" slug={inquirySlug} itemName={`${name} | ${collectionName}`} />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <h2 className="text-display-md">{t("common.exploreOther")}</h2>
          <ul className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-2">
            {otherBungalows.map((other, index) => {
              const otherName = other.name;
              const image = {
                src: other.image,
                alt: other.imageAlt,
              };
              return (
                <Reveal as="li" key={other.slug} delay={index * 100} className="group">
                  <Link href={`${COLLECTION_PATH}/${other.slug}`} className="block">
                    <div className="relative overflow-hidden">
                      <MediaFrame image={image} locale={locale} ratio="4 / 3" sizes="(min-width: 768px) 50vw, 100vw" zoom={false} tone="sage" />
                    </div>
                    <h3 className="mt-5 text-display-sm">{otherName}</h3>
                    <p className="mt-3 max-w-lg text-mist">{localize(other.summary, locale)}</p>
                    <span className="mt-5 inline-flex items-center gap-2 border-b border-ink/40 pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors group-hover:border-ink">
                      {t("overview.exploreBungalow")} <ArrowRight aria-hidden="true" className="size-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: nav("home"), path: "/" },
            { name: nav("vacationRentals"), path: "/vacation-rentals" },
            { name: collectionName, path: COLLECTION_PATH },
            { name, path: propertyPath },
          ], locale),
          {
            "@context": "https://schema.org",
            "@type": "VacationRental",
            name: `${name} | ${collectionName}`,
            description: propertyDescription,
            url: absoluteUrl(localizedPath(locale, propertyPath)),
            address: {
              "@type": "PostalAddress",
              addressLocality: collectionData.location.city,
              addressRegion: collectionData.location.region,
              addressCountry: "CR",
            },
            containsPlace: {
              "@type": "Accommodation",
              occupancy: { "@type": "QuantitativeValue", value: bungalow.maxGuests },
            },
          },
        ]}
      />
    </>
  );
}
