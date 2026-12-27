import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import SiteScripts from "./SiteScripts";
import { SiteBorders, SiteHeader } from "./SiteHeader";

// Metricool web analytics tag for the tmitchmachine brand, exactly as Metricool
// gives it. Metricool looks for it in the page HTML to verify the site.
const METRICOOL_TAG = `function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"cb9b56b57f6740a206c77cd946023f93"})});`;

export const siteMetadata: Metadata = {
  title: "T Mitch Machine",
  description:
    "Travis Mitchell: college student researcher, and the apps, sites and deals he has worked on.",
  authors: [{ name: "Mashup templates have been developped by Orson.io team" }],
  other: { google: "notranslate", "msapplication-tap-highlight": "no" },
  icons: {
    shortcut: "/static/assets/images/verified.png",
    apple: { url: "/static/assets/apple-icon-180x180.png", sizes: "180x180" },
  },
};

// The <html>/<body> shell every page shared in the Flask templates. The site
// has two variants (home vs. everything else), each used by its own root layout.
export default function SiteDocument({
  bodyClass,
  navVariant,
  init,
  children,
}: {
  bodyClass: string;
  navVariant: "default" | "inverse";
  init: ("type" | "movingBackgroundImage" | "navActivePage")[];
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta content="IE=edge" httpEquiv="X-UA-Compatible" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link href="/static/main.3f6952e4.css" rel="stylesheet" />
      </head>
      <body className={bodyClass}>
        <SiteBorders />
        <SiteHeader variant={navVariant} />
        {children}
        <SiteScripts init={init} />
        <Analytics />
        {process.env.VERCEL_ENV === "production" && (
          <script dangerouslySetInnerHTML={{ __html: METRICOOL_TAG }} />
        )}
      </body>
    </html>
  );
}
