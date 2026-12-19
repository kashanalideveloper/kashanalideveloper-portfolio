// src/app/lib/seo.js
// Shared SEO metadata builder for blog articles — keeps OpenGraph/Twitter
// markup consistent across every article without duplicating it per page.
import { SITE } from "./site";
import { ARTICLES } from "./blog";

// Keep article metadata focused on services the portfolio actually offers.
const GLOBAL_KEYWORDS = [
  "developer portfolio nextjs",
  "developer portfolio react",
  "web developer portfolio examples",
  "hire a web developer",
  "hire nextjs developer",
  "hire react developer",
  "hire frontend developer",
  "hire wordpress developer",
  "hire freelance web developer",
  "web developer in Lahore Pakistan",
  "freelance web developer Pakistan",
  "Next.js and React development",
  "WordPress and Shopify development",
  "website performance optimization",
  "hire remote frontend developer",
  "full stack web developer Pakistan",
  "custom web application development",
  "affordable web development services",
  "SEO optimized web design agency",
  "front-end development services Lahore Karachi Islamabad",
  "hire React.js developer USA UK Canada UAE",
  "AI web development services Pakistan",
  "Core Web Vitals optimization specialist",
  "custom SaaS development company",
  "freelance web designer Pakistan",
  "top web developer Lahore",
  "responsive web design services",
  "UI UX design and conversion optimization",
  "javascript typescript web development",
  // Low-difficulty, high-search-volume, high-converting long-tail keywords:
  "hire nextjs developer in Lahore",
  "affordable react developer for hire",
  "custom website development for small business Pakistan",
  "hire freelance frontend developer online",
  "hire wordpress expert in Pakistan",
  "next.js app router development services",
  "hire local web developer near me Lahore",
  "hire remote javascript developer Pakistan",
  "fast business website development services",
  "hire dedicated frontend engineer for startup",
  "hire remote react developer pakistan",
  "custom web design and development Lahore",
  // Real Estate & Local SEO keywords:
  "seo services for real estate lahore",
  "real estate web development services lahore",
  "real estate website design pakistan",
  "property portal development company lahore",
  "seo optimization for real estate websites",
  "digital marketing and seo for real estate agencies lahore",
  "real estate CRM web development pakistan",
  // High-search-volume, low-KD easy-to-rank commercial keywords:
  "hire reactjs developer for startup",
  "custom web development agency Lahore",
  "best web developer in Lahore Pakistan",
  "hire full stack developer remote",
  "next.js web development company",
  "hire wordpress developer pakistan",
  "affordable web design and development services",
  "hire expert frontend developer",
  "hire remote react js developer",
  "custom web application development company",
  "hire web developer for small business",
  "hire javascript developer remote",
];

// Category-specific keywords — mixed into each article's metadata.
const CATEGORY_KEYWORDS = {
  Services: ["front-end development services", "hire dedicated frontend developer", "hire developer for a project"],
  Career: ["frontend developer career guide", "learn frontend development 2026", "web developer portfolio tips"],
  Interviews: ["frontend interview questions", "web developer interview preparation"],
  Development: ["web development tips", "software development guide", "developer portfolio github"],
  Hiring: ["hire web developer guide", "how to hire a website developer", "hire developer for website", "hire full stack developer"],
  "Web Development": ["custom web development services", "professional website development", "web developer portfolio design"],
  WordPress: ["wordpress developer pakistan", "custom wordpress development", "hire wordpress developer"],
  "React.js": ["react js development services", "react development company", "hire react developer"],
  "UI/UX": ["ui ux design services", "conversion focused web design", "developer portfolio ui design"],
  Performance: ["website speed optimization services", "core web vitals optimization"],
  Maintenance: ["website maintenance services", "website security services"],
  "Next.js": ["next js development services", "next.js app router developer", "hire nextjs developer", "developer portfolio nextjs"],
  AI: ["ai web development", "hire ai developer"],
  Portfolio: ["developer portfolio tips", "frontend portfolio examples", "developer portfolio website", "developer portfolio inspiration"],
  Projects: ["frontend project ideas", "developer portfolio projects", "developer portfolio source code"],
  SEO: ["seo services pakistan", "improve website ranking google"],
  Backend: ["backend development services", "node.js api development"],
  React: ["react development services", "react performance optimization"],
};

// Derive keyword phrases from the article title — each meaningful line of the
// title becomes a long-tail keyword phrase.
function titleKeywords(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s:]/g, " ")
    .split(/\s{2,}|\s:\s|:\s/)
    .filter((part) => part.trim().length > 3)
    .map((part) => part.trim());
}

export function articleKeywords(slug, extra = []) {
  const article = ARTICLES.find((a) => a.slug === slug);
  const categoryKeys = article ? CATEGORY_KEYWORDS[article.category] || [] : [];
  const titleKeys = article ? titleKeywords(article.title) : [];
  return [...new Set([...titleKeys, ...categoryKeys, ...GLOBAL_KEYWORDS, ...extra])].slice(0, 20);
}

export function blogMetadata({ title, description, slug, keywords }) {
  const url = `${SITE.url}blog/${slug}`;
  // Use the article's own banner as the OG image when available — much better
  // social click-through than one generic site-wide image.
  const article = ARTICLES.find((a) => a.slug === slug);
  const ogImage = article
    ? `${SITE.url}${article.image}`
    : `${SITE.url}og-image.png`;
  // Auto-assembled keywords: title-derived + category + global + any extras.
  const kw = articleKeywords(slug, keywords || []);
  return {
    title,
    description,
    keywords: kw,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: article ? toIsoDate(article.date) : undefined,
      locale: "en_US",
      siteName: `${SITE.name} Developer Portfolio`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

const MONTH_INDEX = {
  January: "01", February: "02", March: "03", April: "04",
  May: "05", June: "06", July: "07", August: "08",
  September: "09", October: "10", November: "11", December: "12",
};

function toIsoDate(dateStr) {
  const [month, year] = dateStr.split(" ");
  return `${year}-${MONTH_INDEX[month] || "01"}-01`;
}