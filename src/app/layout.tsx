import type { Metadata } from "next";
import { Outfit, Inter, Caveat } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.elementail.in"),
  title: "Elementail — Digital Growth Agency Pune | Branding, Web Dev, Performance Marketing & SEO",
  description:
    "Elementail is a premium digital growth agency in Pune transforming ambitious businesses with high-converting branding, Next.js web development, performance marketing, SEO, and social reel production.",
  keywords: [
    "Digital Growth Agency",
    "Digital Growth Agency Pune",
    "Web Development Pune",
    "Performance Marketing Agency India",
    "Branding and Creative Design Agency",
    "SEO Strategy Pune",
    "Social Reels Production Agency",
    "Elementail",
  ],
  authors: [{ name: "Priyansh Dixit", url: "https://www.elementail.in" }],
  openGraph: {
    title: "Elementail — Turning Ideas Into Brands. Turning Brands Into Growth.",
    description:
      "Creative Ideas. Smart Strategies. Real Growth. Transforming ambitious companies into market leaders.",
    url: "https://www.elementail.in",
    siteName: "Elementail",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Elementail Digital Growth Agency — Turning Ideas Into Brands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elementail — Digital Growth Agency",
    description: "Turning Ideas Into Brands. Turning Brands Into Growth.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLdLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Elementail",
  "image": "https://www.elementail.in/og-image.png",
  "url": "https://www.elementail.in",
  "telephone": "+91-8858766014",
  "email": "hello@elementail.in",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 18.5204,
    "longitude": 73.8567,
  },
  "sameAs": [
    "https://instagram.com/elementail",
    "https://linkedin.com/company/elementail",
    "https://facebook.com/elementail",
    "https://twitter.com/elementail",
  ],
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Elementail",
  "url": "https://www.elementail.in",
  "logo": "https://www.elementail.in/og-image.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-8858766014",
    "contactType": "customer service",
    "email": "hello@elementail.in",
    "areaServed": "IN",
    "availableLanguage": ["English", "Hindi"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${caveat.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f8f6ff] text-[#1e1b4b] selection:bg-[#7c3aed] selection:text-white">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
