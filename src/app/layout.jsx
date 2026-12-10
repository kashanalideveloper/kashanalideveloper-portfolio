// src/app/layout.jsx
import "./globals.css";
import SiteShell from "./Components/SiteShell";
import { LanguageProvider } from "./Components/LanguageContext";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import { SITE } from "./lib/site";

import { Poppins } from "next/font/google";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
});

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#071018" },
  ],
};

export const metadata = {
  title: {
    default: "Malik Kashan | Expert Web Developer in Lahore, Pakistan",
    template: "%s | Malik Kashan",
  },
  description:
    "Malik Kashan is a Lahore-based web developer specializing in Next.js, React & WordPress. Explore projects and hire top tech talent.",
  keywords: [
    "Malik Kashan web developer",
    "web developer in Lahore Pakistan",
    "developer portfolio nextjs",
    "developer portfolio react",
    "web developer portfolio examples",
    "developer portfolio website design",
    "developer portfolio github",
    "developer portfolio inspiration",
    "full stack developer portfolio",
    "frontend developer portfolio examples",
    "developer personal portfolio website",
    "hire a web developer",
    "hire website developer",
    "hire nextjs developer",
    "hire react developer",
    "hire frontend developer",
    "hire freelance web developer",
    "hire wordpress developer",
    "hire a dedicated developer",
    "hire developer for a project",
    "hire developer for website",
    "hire a developer to make an app",
    "freelance web developer Pakistan",
    "Next.js developer for hire",
    "React developer Pakistan",
    "WordPress developer Lahore",
    "Shopify developer Pakistan",
    "custom web application development",
    "website performance optimization",
    "SEO-friendly web development",
    "hire remote frontend developer",
    "full stack web developer Pakistan",
    "affordable web design agency",
    "top web developer Lahore",
    "hire React.js developer USA UK",
    "front-end development services Lahore Karachi Islamabad",
    "AI web development services Pakistan",
    "WooCommerce and Shopify expert Pakistan",
    "Core Web Vitals optimization specialist",
    "hire freelance web designer Pakistan",
    "MVP development agency for startups Austin",
    "custom SaaS development company Austin TX",
    "hire React Native developers in Austin",
    "AI automation consulting for small business Austin",
    "affordable web application development Austin",
    "B2B software modernization services Austin",
    "custom AI integration services Toronto",
    "fintech app development company Toronto",
    "dedicated offshore software developers Toronto startups",
    "healthcare software development PIPEDA compliant Toronto",
    "Next.js and Node.js development agency Toronto",
    "legacy system migration services Toronto",
    "bespoke CRM development for SMEs London",
    "fintech MVP development agency London",
    "Shopify Plus custom app developers London",
    "AI chatbot development for e-commerce London",
    "hire Python Django developers London",
    "GDPR compliant custom software development UK",
    "custom real estate CRM development Dubai",
    "e-commerce mobile app development company Dubai",
    "bilingual Arabic English website development Dubai",
    "AI workflow automation agency Dubai",
    "on-demand delivery app developers in Dubai",
    "custom ERP software solutions for SMEs Dubai",
    "AI adoption statistics in small businesses 2026",
    "SaaS development cost statistics and benchmarks",
    "MVP development cost calculator",
    "SaaS pricing model calculator",
    "software project timeline estimator",
    "cloud hosting cost comparison calculator",
    "how much does it cost to build a fintech app in UK",
    "custom ERP software development cost breakdown",
    "cost to hire dedicated React developers in Canada",
    "real estate app development cost in Dubai",
    "Next.js vs React performance benchmark for SaaS",
    "Node.js vs Python Django for fintech backend",
    "AWS vs Vercel cost comparison for startups",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: "Malik Kashan",
  publisher: "Malik Kashan",
  applicationName: "Malik Kashan Developer Portfolio",
  category: "Web Development Portfolio",
  metadataBase: new URL(SITE.url),

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    title: "Malik Kashan",
    statusBarStyle: "default",
  },

  alternates: {
    canonical: "./",
  },

  verification: {
    google: "v2KWFtlz9ZQ_XELE-59AdmLBPLWkMIHtqIS57JLfMes",
  },

  icons: {
    icon: [{ url: "/favicon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: [{ url: "/favicon.png", sizes: "180x180", type: "image/png" }],
  },

  openGraph: {
    title: "Malik Kashan | Web Developer in Lahore, Pakistan",
    description:
      "Explore Next.js, React, WordPress and Shopify projects by Malik Kashan, a web developer based in Lahore, Pakistan.",
    url: SITE.url,
    siteName: "Malik Kashan Developer Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Malik Kashan, web developer in Lahore, Pakistan",
      },
    ],
    locale: "en_US",
    type: "profile",
  },

  twitter: {
    card: "summary_large_image",
    title: "Malik Kashan | Web Developer in Lahore, Pakistan",
    description:
      "Next.js, React, WordPress and Shopify projects by Malik Kashan, a web developer based in Lahore, Pakistan.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  // GOOGLE SCHEMA MARKUP (Structured Data With Live Authentic Profiles)
  const siteUrl = SITE.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Malik Kashan",
    url: siteUrl,
    image: `${siteUrl}/og-image.png`,
    jobTitle: "Web Developer",
    worksFor: {
      "@type": "Organization",
      name: "Freelance",
    },
    sameAs: [
      SITE.github,
      "https://www.linkedin.com/in/kashan-ali-62401a420/",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    knowsAbout: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js",
      "Python", "PHP", "Laravel", "WordPress", "Shopify",
      "Web Development", "AI Development", "Frontend Development", "SEO"
    ],
    knowsLanguage: ["English", "Urdu"],
  };
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Malik Kashan - Web Development & Next.js Expert",
    image: `${siteUrl}/og-image.png`,
    "@id": siteUrl,
    url: siteUrl,
    telephone: SITE.phoneDisplay,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.5204,
      longitude: 74.3587,
    },
    sameAs: [
      SITE.github,
      "https://www.linkedin.com/in/kashan-ali-62401a420/",
    ],
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Singapore" },
      { "@type": "Country", name: "Ireland" },
      { "@type": "Country", name: "New Zealand" },
      { "@type": "Country", name: "Worldwide" }
    ],
    knowsAbout: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js",
      "Python", "PHP", "Laravel", "WordPress", "Shopify",
      "Web Development", "AI Development", "Core Web Vitals", "SEO"
    ],
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Injecting Structured Data into HTML Head for Google Bot */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: `${SITE.name} Developer Portfolio`,
              url: siteUrl,
              description:
                "Portfolio of Malik Kashan — Frontend & WordPress Developer in Lahore, Pakistan.",
              author: { "@type": "Person", name: SITE.name, url: siteUrl },
              inLanguage: "en-US",
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-brandBg text-brandInk">
        <LanguageProvider>
          <SiteShell>
            {children}
          </SiteShell>
        </LanguageProvider>
        <Analytics />
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="JRt/iijwZuJNXE1CnFms7A"
          async
          strategy="afterInteractive"
        />
      </body>
      <GoogleAnalytics gaId="G-8WDLQDGS1C" />
    </html>
  );
}
