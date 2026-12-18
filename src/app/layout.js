import "./globals.css";
import localFont from "next/font/local";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { contactEmail, links, siteUrl, tagline } from "../lib/content";

// The brand faces are served from the repository so a build never depends on a font host.
const chakra = localFont({
  src: [
    { path: "../fonts/ChakraPetch-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ChakraPetch-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/ChakraPetch-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-chakra",
  display: "swap",
});

const grotesk = localFont({
  src: "../fonts/SpaceGrotesk-var.woff2",
  weight: "300 700",
  variable: "--font-grotesk",
  display: "swap",
});

const jetbrains = localFont({
  src: "../fonts/JetBrainsMono-var.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
});

const title = `Open Esquire — ${tagline}`;
const description =
  "Open Esquire is a Pittsburgh law practice for founders, funds, and operators in the on-chain economy: corporate and securities work, digital assets, payment stablecoins under the GENIUS Act, and regulatory strategy you can actually ship against.";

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
    "Payment stablecoins and the GENIUS Act",
    "Regulatory strategy and compliance",
    "Commercial contracts",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={[chakra.variable, grotesk.variable, jetbrains.variable].join(" ")}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
