import "./globals.css";
import { Chakra_Petch, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { contactEmail, links, siteUrl, tagline } from "../lib/content";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-chakra",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-grotesk",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = `Open Esquire — ${tagline}`;
const description =
  "Open Esquire is a Pittsburgh law practice for founders, funds, and operators in the on-chain economy: corporate and securities work, digital-asset mechanics, and regulatory strategy you can actually ship against.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Open Esquire",
  },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Open Esquire",
    title,
    description,
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: "Open Esquire — Counsel for the on-chain economy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-card.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport = {
  themeColor: "#050608",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Open Esquire",
  slogan: tagline,
  url: `${siteUrl}/`,
  email: contactEmail,
  image: `${siteUrl}/og-card.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pittsburgh",
    addressRegion: "PA",
    addressCountry: "US",
  },
  founder: {
    "@type": "Person",
    name: "Robert D. Leonhard",
    jobTitle: "Attorney",
    url: `${siteUrl}/bio/`,
    sameAs: [links.profile, links.github, links.x],
  },
  sameAs: [links.x, links.github],
  knowsAbout: [
    "Corporate and securities law",
    "Digital assets",
    "Regulatory strategy and compliance",
    "Commercial contracts",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={[chakra.variable, grotesk.variable, jetbrains.variable].join(
        " ",
      )}
    >
      <body>
        <a href="#main" className="oe-skip">
          Skip to content
        </a>
        <div className="oe-stage">
          <div className="oe-sheet">
            {/* Seal watermark from the stationery kit */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="oe-watermark"
              src="/seal.png"
              alt=""
              aria-hidden="true"
              width={460}
              height={460}
              loading="lazy"
            />
            <div className="oe-z">
              <SiteHeader />
            </div>
            <main id="main" className="oe-z oe-main">
              {children}
            </main>
            <div className="oe-z">
              <SiteFooter />
            </div>
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
