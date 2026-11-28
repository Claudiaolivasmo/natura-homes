import type { Metadata } from "next";
import LocaleLayout from "./[locale]/layout";
import HomePage, { generateMetadata as generateHomeMetadata } from "./[locale]/page";

const englishParams = Promise.resolve({ locale: "en" });

export async function generateMetadata(): Promise<Metadata> {
  return generateHomeMetadata({ params: englishParams });
}

export default function Home() {
  return (
    <LocaleLayout params={englishParams}>
      <HomePage params={englishParams} />
    </LocaleLayout>
  );
}
