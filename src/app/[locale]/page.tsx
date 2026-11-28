import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { editorial } from "@/config/media";
import { HomeHero } from "@/components/home/HomeHero";
import { Reveal } from "@/components/animations/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink } from "@/components/ui/Button";
import { RentalCard } from "@/components/properties/RentalCard";
import { ExperienceCard } from "@/components/experiences/ExperienceCard";
import { getExperiences, getFeaturedVacationRentals } from "@/lib/content";
import { toExperienceCard, toRentalCard } from "@/lib/view-models";
import { asLocale } from "@/lib/i18n-content";
import { buildMetadata } from "@/lib/seo";
import { experienceCategories, type ExperienceCategory } from "@/schemas/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    ...buildMetadata({ locale, path: "/", title: t("homeTitle"), description: t("defaultDescription"), image: editorial.homeHero?.src ?? editorial.conciergeHero?.src }),
    title: { absolute: t("homeTitle") },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home" });
  const tExperiences = await getTranslations({ locale, namespace: "concierge" });

  const [rentals, experiences] = await Promise.all([
    getFeaturedVacationRentals(3),
    getExperiences(),
  ]);
  const featuredExperiences = experiences
    .filter((experience) => experience.category === "adventure-nature" && experience.featured)
    .slice(0, 3);
  const featuredCombinations = experiences
    .filter((experience) => experience.category === "curated-combinations" && experience.featured)
    .slice(0, 3);
  const categoryImages: Partial<Record<ExperienceCategory, typeof editorial.homeAdventure>> = {
    "adventure-nature": editorial.homeAdventure,
    "curated-combinations": editorial.homeCuratedCombinations,
    wellness: editorial.homeWellness,
  };
  const categories = experienceCategories
    .map((category) => {
      const entries = experiences.filter((experience) => experience.category === category);
      return {
        category,
        image: categoryImages[category] ?? entries.find((experience) => experience.images[0])?.images[0] ?? null,
      };
    })
    .filter(({ category }) => experiences.some((experience) => experience.category === category));

  return (
    <>
      <HomeHero locale={locale} fallback={editorial.homeHero?.src ?? editorial.conciergeHero?.src ?? featuredExperiences[0]?.images[0]?.src ?? ""} />

      <section id="intro" className="section-y overflow-hidden">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 lg:pt-16">
            <SectionIntro index="01" eyebrow={t("destination.eyebrow")} title={t("destination.title")} />
            <Reveal delay={200}>
              <div className="mt-10 max-w-xl space-y-5 text-lede text-mist">
                <p>{t("destination.p1")}</p>
                <p>{t("destination.p2")}</p>
              </div>
            </Reveal>
            <Reveal delay={260}>
              <ButtonLink href="/about-contact" variant="text" arrow className="mt-10">{t("destination.cta")}</ButtonLink>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5 lg:col-start-8">
            <Reveal variant="mask" className="ml-auto w-[82%]">
              <MediaFrame image={editorial.homeDestination ?? featuredExperiences[0]?.images[0]} locale={locale} ratio="3 / 4" sizes="(min-width: 1024px) 35vw, 80vw" />
            </Reveal>
            <Reveal variant="mask" delay={250} className="-mt-28 w-[52%] border-[10px] border-ivory sm:-mt-40">
              <MediaFrame image={editorial.homeWildlife ?? featuredExperiences[2]?.images[0] ?? featuredExperiences[1]?.images[0]} locale={locale} ratio="4 / 5" tone="sage" sizes="(min-width: 1024px) 22vw, 50vw" />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="experiences" className="section-y bg-sand/60">
        <div className="container-site">
          <SectionIntro index="02" eyebrow={t("categories.eyebrow")} title={t("categories.title")} lede={t("categories.lede")} />
          <ul className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ category, image }, index) => (
              <Reveal as="li" key={category} delay={(index % 4) * 80}>
                <article className="group relative">
                  <MediaFrame image={image} locale={locale} ratio={index % 3 === 1 ? "4 / 5" : "3 / 4"} tone={index % 2 ? "sage" : "sand"} sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw" />
                  <p className="eyebrow mt-5 text-mist">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-display-sm">
                    <Link href={`/concierge/category/${category}`} className="after:absolute after:inset-0 after:content-['']">
                      {tExperiences(`categories.${category}`)}
                    </Link>
                  </h3>
                </article>
              </Reveal>
            ))}
          </ul>
          <ButtonLink href="/concierge" variant="text" arrow className="mt-12">{t("categories.cta")}</ButtonLink>
        </div>
      </section>

      {featuredExperiences.length > 0 && (
        <section className="section-y">
          <div className="container-site">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionIntro index="03" eyebrow={t("featured.eyebrow")} title={t("featured.title")} lede={t("featured.lede")} />
              <Reveal variant="fade">
                <ButtonLink href="/concierge/category/adventure-nature" variant="outline" arrow>{t("featured.cta")}</ButtonLink>
              </Reveal>
            </div>
            <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {featuredExperiences.map((experience, index) => (
                <Reveal as="li" key={experience.slug} delay={index * 100}>
                  <ExperienceCard
                    experience={toExperienceCard(experience, locale)}
                    ratio="4 / 5"
                    tone={index % 2 ? "sage" : "sand"}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {featuredCombinations.length > 0 && (
        <section className="on-dark section-y bg-ink text-ivory">
          <div className="container-site">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionIntro tone="light" index="04" eyebrow={t("combinations.eyebrow")} title={t("combinations.title")} lede={t("combinations.lede")} />
              <Reveal variant="fade">
                <ButtonLink href="/concierge/category/curated-combinations" variant="outline-light" arrow>{t("combinations.cta")}</ButtonLink>
              </Reveal>
            </div>
            <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCombinations.map((experience, index) => (
                <Reveal as="li" key={experience.slug} delay={index * 100}>
                  <ExperienceCard
                    experience={toExperienceCard(experience, locale)}
                    ratio="4 / 5"
                    tone="ink"
                    onDark
                    showCategory={false}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {rentals.length > 0 && (
        <section className="section-y">
          <div className="container-site">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionIntro index="05" eyebrow={t("stays.eyebrow")} title={t("stays.title")} lede={t("stays.lede")} />
              <Reveal variant="fade">
                <ButtonLink href="/vacation-rentals" variant="outline" arrow>{t("stays.cta")}</ButtonLink>
              </Reveal>
            </div>
            <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {rentals.map((rental, index) => (
                <Reveal as="li" key={rental.slug} delay={index * 100}>
                  <RentalCard
                    rental={toRentalCard(rental, locale)}
                    ratio="4 / 5"
                    sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 100vw"
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section-y bg-sand/60">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12">
          <Reveal variant="mask" className="lg:col-span-6">
            <MediaFrame image={editorial.homeConcierge ?? editorial.conciergeHero} locale={locale} ratio="5 / 4" tone="sage" sizes="(min-width: 1024px) 50vw, 100vw" />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionIntro index="06" eyebrow={t("concierge.eyebrow")} title={t("concierge.title")} lede={t("concierge.lede")} />
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
              <ButtonLink href="/concierge#request" arrow>{t("concierge.primaryCta")}</ButtonLink>
              <ButtonLink href="/about-contact#contact" variant="text" arrow>{t("concierge.secondaryCta")}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y-sm border-t border-line">
        <div className="container-site flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow text-mist">{t("owners.eyebrow")}</p>
            <h2 className="mt-3 text-display-sm">{t("owners.title")}</h2>
            <p className="mt-2 max-w-2xl text-mist">{t("owners.text")}</p>
          </div>
          <Reveal variant="fade">
            <ButtonLink href="/property-management" variant="text" arrow>{t("owners.cta")}</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
