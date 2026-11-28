import { defineRouting } from "next-intl/routing";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

const localePrefix = process.env.NODE_ENV === "development" ? "always" : "as-needed";

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix,
});
