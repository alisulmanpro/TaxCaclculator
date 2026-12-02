// ─────────────────────────────────────────────────────────────────────────────
//  SEO & SITE SETTINGS — the one file the person doing SEO needs to edit.
//
//  • Site name, domain, language, social handles  → `site`
//  • Title / description / H1 / keywords per page → `pages`
//  • FAQ questions & answers (also feed the FAQ rich result) → lib/faqs.ts
//  • Step-by-step guide                           → SEO.md
//
//  Everything below is read by: <head> metadata (app/layout.tsx + each page),
//  canonical URLs, sitemap.xml, robots.txt, JSON-LD structured data, the social
//  share image (opengraph-image.tsx) and the web manifest. Change it here once
//  and it changes everywhere.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * "Last updated" dates of the information pages (YYYY-MM-DD). Change a date only when that page's
 * wording changes: it is shown on the page and written to sitemap.xml.
 */
export const pageDates = {
  about: "2026-12-03",
  privacy: "2026-11-30",
  terms: "2026-11-30",
  contact: "2026-12-02",
  faqs: "2026-12-03",
  slabs: "2026-12-02",
  guides: "2026-12-03",
  guideSlabs: "2026-12-02",
  guideDeductions: "2026-12-02",
  guideFiling: "2026-12-02",
} as const;

export const site = {
  /** Brand name shown in titles, structured data and the share image. */
  name: "FindTaxCalculator.com",
  /** Short name used by the web manifest / home-screen icon. */
  shortName: "FindTaxCalculator",
  /**
   * Production domain with no trailing slash. Can be overridden with the
   * NEXT_PUBLIC_SITE_URL environment variable (e.g. for a staging site).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://findtaxcalculator.com").replace(/\/+$/, ""),
  /** Official contact email address. */
  contactEmail: "contact@findtaxcalculator.com",
  /** Language of the content (html lang attribute + structured data). */
  language: "en",
  /** OpenGraph locale. */
  locale: "en_PK",
  /** Country the content is about. */
  country: "Pakistan",
  /** Theme colour used by the browser UI and the web manifest. */
  themeColor: "#0F6B4C",
  /** Optional: X/Twitter handle without the @ (leave "" if none). */
  twitterHandle: "",
  /** Optional: social profile URLs, listed in the Organization structured data. */
  sameAs: [] as string[],
  /**
   * Search Console / Bing verification codes. Prefer setting these as
   * environment variables so they are not committed:
   *   GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION
   */
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION ?? "",
    bing: process.env.BING_SITE_VERIFICATION ?? "",
  },
  /** Fiscal years covered — used in descriptions and structured data. */
  fiscalYearsCovered: "FY 2020–21 to FY 2026–27",
  /**
   * Last verified update date for tax rates and calculator logic.
   * Format: D MMMM YYYY. Update manually only after verified tax schedule changes.
   */
  taxRatesLastUpdated: "14 November 2026",
  /**
   * Last reviewed date for official resources links and government portals.
   * Update manually only when links and authority records are checked.
   */
  officialResourcesLastReviewed: "14 November 2026",
} as const;

export type PageKey =
  | "home"
  | "multiYear"
  | "slabs"
  | "guides"
  | "guideSlabs"
  | "guideDeductions"
  | "guideFiling"
  | "faqs"
  | "about"
  | "contact"
  | "privacy"
  | "terms"
  | "sitemap";
/** Pages that are calculators (they get WebApplication structured data). */
export type CalculatorKey = "home" | "multiYear";

export type PageSeo = {
  /** URL path, starting with "/". */
  path: string;
  /** <title> — the site name is added automatically ("… | Tax Calculator"). Keep the total ≤ 60 characters. */
  title: string;
  /** Use `title` exactly as written, without adding the site name. */
  absoluteTitle?: boolean;
  /** Meta description — aim for 140–160 characters. */
  description: string;
  /** Visible <h1>. */
  h1: string;
  /** Short text under the H1. */
  lead: string;
  /** Title for social cards (defaults to `title`). */
  socialTitle?: string;
  /** Text printed on the social share image. */
  socialImageText: string;
  /** Keywords (Google ignores the tag, but Bing and internal search use it). */
  keywords: string[];
  /** Sitemap hints. Update `lastModified` whenever the page content changes. */
  sitemap: { priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly"; lastModified: string };
  /** Label used in the main navigation and breadcrumbs. */
  navLabel: string;
  /** What the tool does, for WebApplication structured data (calculator pages only). */
  appDescription?: string;
};

export const pages: Record<PageKey, PageSeo> = {
  home: {
    path: "/",
    title: "Pakistan Salary Tax Calculator 2026–27",
    description:
      "Free Pakistan salary tax calculator. Enter your monthly salary to see income tax, take-home pay and tax slabs for FY 2020–21 to 2026–27. Private and instant.",
    h1: "Pakistan Salary & Income Tax Calculator",
    lead: "Type your monthly salary. See your tax and your take-home pay in seconds.",
    socialImageText: "See your tax and take-home pay in seconds",
    keywords: [
      "Pakistan salary tax calculator",
      "income tax calculator Pakistan",
      "salary tax 2026-27",
      "FBR tax slabs",
      "take home salary Pakistan",
      "monthly tax calculator",
    ],
    sitemap: { priority: 1, changeFrequency: "monthly", lastModified: "2026-11-30" },
    navLabel: "Salary tax",
    appDescription:
      "Calculates Pakistan salaried-person income tax, monthly and annual take-home pay, tax slabs and year-to-year comparison.",
  },
  multiYear: {
    path: "/multi-year-calculator",
    title: "Multi-Year Salary Tax Calculator Pakistan",
    description:
      "Changed jobs or got a raise? Add each salary period and get your Pakistan income tax per fiscal year, with mid-month changes and totals. Free and private.",
    h1: "Pakistan Multi-Year Income Tax Calculator",
    lead: "Salary changed or new job? Add each period and see your tax for every fiscal year.",
    socialImageText: "Tax across several salaries and fiscal years",
    keywords: [
      "multi year salary tax calculator Pakistan",
      "salary increment tax calculator",
      "income tax with job change Pakistan",
      "fiscal year tax calculator",
      "salary history tax",
    ],
    sitemap: { priority: 0.9, changeFrequency: "monthly", lastModified: "2026-11-28" },
    navLabel: "Multi-year",
    appDescription:
      "Calculates Pakistan salary income tax across several salary periods, splitting each period by fiscal year and adding up gross, tax and net income.",
  },
  slabs: {
    path: "/income-tax-slabs",
    title: "Pakistan Income Tax Slabs for Salaried Persons",
    description:
      "Salaried income tax slabs in Pakistan for every fiscal year from 2020–21 to 2026–27, with rates, income bands and surcharge rules as used by our calculators.",
    h1: "Income Tax Slabs for Salaried Individuals",
    lead: "The slab rates and income bands our calculators apply, for each fiscal year from 2020–21 to 2026–27.",
    socialImageText: "Salaried income tax slabs, year by year",
    keywords: ["Pakistan income tax slabs", "salaried tax slabs 2026-27", "FBR tax slabs", "tax slabs 2025-26"],
    sitemap: { priority: 0.8, changeFrequency: "monthly", lastModified: pageDates.slabs },
    navLabel: "Income Tax Slabs",
  },
  guides: {
    path: "/tax-guides",
    title: "Pakistan Tax Guides: Slabs, Deductions and Filing",
    description:
      "Plain-English guides to income tax in Pakistan for salaried people: how slabs work, deductions and credits, and how to file your return, with links to official FBR sources.",
    h1: "Pakistan Tax Guides",
    lead: "Practical, plain-English guidance for understanding and filing income tax in Pakistan.",
    socialImageText: "Pakistan tax guides in plain English",
    keywords: ["Pakistan tax guides", "income tax guide Pakistan", "how to file tax return Pakistan", "salaried tax guide"],
    sitemap: { priority: 0.8, changeFrequency: "monthly", lastModified: pageDates.guides },
    navLabel: "Tax Guides",
  },
  guideSlabs: {
    path: "/tax-guides/income-tax-slabs",
    title: "Income Tax Slabs & System in Pakistan Explained",
    description:
      "How Pakistan's progressive income tax works for salaried people: slabs, tax years, the surcharge and a worked example, with links to the calculators.",
    h1: "Income Tax Slabs & System",
    lead: "How progressive slabs turn a salary into a tax figure, explained step by step with a worked example.",
    socialImageText: "How progressive income tax slabs work",
    keywords: ["how income tax slabs work Pakistan", "progressive tax Pakistan", "salaried person tax system"],
    sitemap: { priority: 0.7, changeFrequency: "monthly", lastModified: pageDates.guideSlabs },
    navLabel: "Income Tax Slabs & System",
  },
  guideDeductions: {
    path: "/tax-guides/tax-deductions-and-credits",
    title: "Tax Deductions & Credits for Salaried Persons in Pakistan",
    description:
      "What deductions, tax credits and exemptions can mean for a salaried person in Pakistan, how they differ, and what our calculators do and do not include.",
    h1: "Tax Deductions & Credits",
    lead: "Understand how deductions, credits and exemptions differ, and where to confirm the rules that apply to you.",
    socialImageText: "Deductions, credits and exemptions explained",
    keywords: ["tax credits Pakistan salaried", "tax deductions Pakistan", "tax rebate teacher Pakistan"],
    sitemap: { priority: 0.7, changeFrequency: "monthly", lastModified: pageDates.guideDeductions },
    navLabel: "Tax Deductions & Credits",
  },
  guideFiling: {
    path: "/tax-guides/filing-your-tax-return",
    title: "How to File Your Income Tax Return in Pakistan",
    description:
      "A step-by-step overview of filing an individual income tax return in Pakistan: registration on IRIS, documents to gather, the 30 September deadline and what to check.",
    h1: "Filing Your Tax Return",
    lead: "The main steps of filing an individual income tax return with the FBR, from registration to submission.",
    socialImageText: "Filing your income tax return, step by step",
    keywords: ["how to file income tax return Pakistan", "IRIS portal return", "FBR return deadline 30 September"],
    sitemap: { priority: 0.7, changeFrequency: "monthly", lastModified: pageDates.guideFiling },
    navLabel: "Filing Your Tax Return",
  },
  faqs: {
    path: "/faqs",
    title: "Pakistan Income Tax FAQs: Slabs, Returns and NTN",
    description:
      "Plain answers to common questions about income tax in Pakistan: tax slabs, fiscal year, salary tax, NTN, IRIS, the 30 September return deadline and take-home pay.",
    h1: "Frequently Asked Questions",
    lead: "Plain answers to common questions about income tax in Pakistan, for salaried people.",
    socialImageText: "Pakistan income tax questions, answered",
    keywords: ["Pakistan income tax FAQ", "what is NTN Pakistan", "salary tax questions Pakistan", "FBR return deadline"],
    sitemap: { priority: 0.6, changeFrequency: "monthly", lastModified: pageDates.faqs },
    navLabel: "FAQs",
  },
  about: {
    path: "/about",
    title: "About FindTaxCalculator | Pakistan Income Tax Calculators",
    absoluteTitle: true,
    description:
      "Learn about FindTaxCalculator, our mission, Pakistan income tax calculators and our approach to helping users understand salary tax and take-home pay.",
    h1: "Making Pakistan Income Tax Easier to Understand",
    lead: "Discover our purpose, our approach and how our calculators help you understand salary income tax and take-home pay in Pakistan.",
    socialTitle: "About FindTaxCalculator",
    socialImageText: "Salary tax and take-home pay, made easier to understand",
    keywords: ["about FindTaxCalculator", "Pakistan income tax calculators", "salary tax Pakistan"],
    sitemap: { priority: 0.5, changeFrequency: "yearly", lastModified: pageDates.about },
    navLabel: "About Us",
  },
  contact: {
    path: "/contact",
    title: "Contact Us",
    description:
      "Contact FindTaxCalculator by email with questions about the calculators, a figure that looks wrong, or suggestions. Please do not send personal tax documents.",
    h1: "Contact Us",
    lead: "Questions about a calculator, a figure that looks wrong or an idea for improving the site? Send us an email.",
    socialImageText: "Questions or feedback? Email us",
    keywords: ["contact FindTaxCalculator", "tax calculator feedback"],
    sitemap: { priority: 0.4, changeFrequency: "yearly", lastModified: pageDates.contact },
    navLabel: "Contact Us",
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "Read the FindTaxCalculator Privacy Policy to understand how we handle calculator inputs, website information, cookies, analytics and advertising.",
    h1: "Your Privacy Matters to Us",
    lead: "Understand how FindTaxCalculator handles website usage, calculator inputs, cookies and related information.",
    socialImageText: "How calculator inputs, cookies and website data are handled",
    keywords: ["FindTaxCalculator privacy policy", "calculator privacy", "cookies and advertising"],
    sitemap: { priority: 0.4, changeFrequency: "yearly", lastModified: pageDates.privacy },
    navLabel: "Privacy Policy",
  },
  terms: {
    path: "/terms-of-use",
    title: "Terms of Use",
    description:
      "Review the terms of use for FindTaxCalculator, including calculator estimates, user responsibilities, tax information and website limitations.",
    h1: "Terms of Use",
    lead: "Please review the terms and conditions governing your use of FindTaxCalculator and its tax calculation tools.",
    socialImageText: "Estimates, responsibilities and limits of our calculators",
    keywords: ["FindTaxCalculator terms of use", "tax calculator disclaimer"],
    sitemap: { priority: 0.4, changeFrequency: "yearly", lastModified: pageDates.terms },
    navLabel: "Terms of Use",
  },
  sitemap: {
    path: "/sitemap",
    title: "Sitemap",
    description:
      "The calculators and key pages of FindTaxCalculator.com in one place. Open a page, copy its link or scan a QR code to share it.",
    h1: "Sitemap",
    lead: "Our calculators and key pages in one place. Open one, copy its link or scan its QR code.",
    socialImageText: "Our calculators and key pages in one place",
    keywords: ["FindTaxCalculator sitemap", "Pakistan tax calculator pages"],
    sitemap: { priority: 0.3, changeFrequency: "monthly", lastModified: "2026-11-30" },
    navLabel: "Sitemap",
  },
};

/** Absolute URL for a path on this site. */
export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** Full <title> text including the site name (used in social cards and the JSON-LD name). */
export const fullTitle = (page: PageSeo) => (page.absoluteTitle ? page.title : `${page.title} | ${site.name}`);

/** "2026-11-30" → "30 November 2026" (the same on every server and browser). */
export const longDate = (isoDate: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
