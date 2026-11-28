import type { ReactNode } from "react";
import "./globals.css";

// Locale layouts own the document so its `lang` attribute matches the page.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
