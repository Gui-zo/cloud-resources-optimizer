import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name}: your cloud bill, corrected line by line`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, url: "/" },
};

export const viewport: Viewport = { themeColor: "#f3efe6", colorScheme: "light" };

/**
 * Runs before first paint. Without JavaScript, or with reduced motion, the bill renders
 * already corrected; with motion allowed, corrections follow the scroll.
 */
const motionClass = `document.documentElement.classList.replace("no-js", matchMedia("(prefers-reduced-motion: reduce)").matches ? "js-static" : "js")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionClass }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
