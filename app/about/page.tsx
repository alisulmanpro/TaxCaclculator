import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import { Icon, type IconName } from "@/app/components/info/icons";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { CtaBand } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages, site } from "@/lib/site";
import { toolCategories } from "@/lib/tools-directory";

/*
 * Describe only what the website really does: no founding story, team, credentials or partnerships.
 * When the wording changes, update `pageDates.about` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("about");

type Item = { icon: IconName; title: string; text: string };

/** "Reading the tax slabs" → "reading-the-tax-slabs", for the ids of the card headings. */
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const jumpLinks = [
  { id: "why", label: "Why we built it" },
  { id: "mission", label: "Mission and approach" },
  { id: "principles", label: "Guiding principles" },
  { id: "calculators", label: "Calculators" },
  { id: "how-it-works", label: "How it works" },
  { id: "accuracy", label: "Accuracy and corrections" },
  { id: "information", label: "Information approach" },
];

const challenges: Item[] = [
  {
    icon: "book",
    title: "Reading the tax slabs",
    text: "Each rate applies only to the income inside its band, and the bands change between fiscal years.",
  },
  {
    icon: "calculator",
    title: "Estimating the tax",
    text: "A bonus, a raise or a job change makes a simple monthly figure much harder to work out by hand.",
  },
  {
    icon: "chart",
    title: "Comparing take-home salary",
    text: "To compare two years or two offers, you need the tax and the net pay side by side.",
  },
];

const mission: Item[] = [
  {
    icon: "calculator",
    title: "Simplifying tax calculations",
    text: "Enter your salary and the calculator applies the slabs of the fiscal year you choose, including a surcharge where that year has one.",
  },
  {
    icon: "book",
    title: "Making tax information understandable",
    text: "Slab tables, band-by-band breakdowns and short answers to common questions explain where a figure comes from.",
  },
  {
    icon: "globe",
    title: "Keeping the tools accessible",
    text: "The calculators are free, need no account and are designed for phones as well as larger screens.",
  },
  {
    icon: "chart",
    title: "Showing your take-home salary",
    text: "Results put monthly and annual net pay next to the tax, so you can see what you keep.",
  },
];

const principles: Item[] = [
  {
    icon: "check",
    title: "Clear Calculations",
    text: "Results set out tax and net income: slab by slab in the salary calculator, and year by year in the multi-year one.",
  },
  {
    icon: "eye",
    title: "Transparent Information",
    text: `The fiscal year and main exclusions are stated. Tax rates and calculator rules were last updated on ${site.taxRatesLastUpdated}.`,
  },
  {
    icon: "sliders",
    title: "User-Friendly Experience",
    text: "Amounts are formatted as you type, results can be saved as a PDF, and pages already saved on your device work offline.",
  },
  {
    icon: "shield",
    title: "Privacy Awareness",
    text: "Tax is calculated in your browser. A share link does contain your figures, and our Privacy Policy explains what that means.",
  },
];

/** Extra line for a calculator card; the calculators themselves come from lib/tools-directory.ts. */
const coverage: Record<string, string> = {
  "salary-tax-calculator": "Fiscal years 2020–21 to 2026–27, with a year-to-year comparison.",
  "multi-year-calculator": "Salary periods from July 2024 to June 2027, split by fiscal year.",
};

const steps = [
  {
    title: "Enter Your Information",
    text: "Provide your monthly salary and the fiscal year, plus any bonus, deductions or tax already withheld. For several jobs or raises, add each salary period with its dates.",
  },
  {
    title: "Apply Relevant Tax Rules",
    text: "The calculator processes your figures in your browser using the salaried-person rules built in for the selected fiscal year or years.",
  },
  {
    title: "Understand Your Results",
    text: "Review estimated tax, take-home salary and the breakdowns, compare years, and download a PDF if you want a copy.",
  },
];

/** Methodology, update and correction policy. Describes only what the site does; no reviewers or credentials. */
const accuracy: Item[] = [
  {
    icon: "calculator",
    title: "How we calculate",
    text: "A calculator takes your annual salary, applies the salaried-person slabs of the fiscal year you choose one band at a time, and adds a surcharge where that year has one. The work is done in your browser.",
  },
  {
    icon: "book",
    title: "What we rely on",
    text: "The rates come from the Finance Acts and the FBR’s published schedules. Guides and FAQs explain how the rules work in general and send you to the FBR for the current notice.",
  },
  {
    icon: "calendar",
    title: "How we update",
    text: `Every information page shows when it was last updated. When a rate or rule changes, the calculators and the dates are updated together. Tax rates and calculator rules were last updated on ${site.taxRatesLastUpdated}.`,
  },
  {
    icon: "mail",
    title: "How we correct",
    text: "If a figure or an explanation looks wrong, email us the page, the fiscal year and the figures. We check it against official sources and correct it when it is wrong.",
  },
];

const sources = [
  {
    name: "Federal Board of Revenue",
    text: "Official income tax information, notifications and publications.",
    href: "https://www.fbr.gov.pk/",
  },
  {
    name: "FBR IRIS portal",
    text: "The FBR’s online system for registration and income tax returns.",
    href: "https://iris.fbr.gov.pk/",
  },
  {
    name: "Pakistan Code",
    text: "Federal laws published by the Ministry of Law and Justice.",
    href: "https://pakistancode.gov.pk/",
  },
];

export default function AboutPage() {
  const page = pages.about;
  const tools = toolCategories.flatMap((category) => category.tools);

  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("about", "Home")} />
      <PageHero
        eyebrow="Built to make tax calculations simpler"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.about, label: longDate(pageDates.about) }}
        actions={
          <>
            <Link className="ph-button" href="/#explore-calculators">
              Explore Calculators
            </Link>
            <Link className="ph-button ph-button-ghost" href="/tax-guides/income-tax-slabs">
              Read Tax Guides
            </Link>
          </>
        }
        features={[
          { icon: "check", label: "Free to use" },
          { icon: "user", label: "No account needed" },
          { icon: "calculator", label: "Calculated in your browser" },
        ]}
      />

      <nav className="ft-jump" aria-label="On this page">
        <div className="ft-wrap">
          <p>On this page</p>
          <ul>
            {jumpLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="ft-band" aria-labelledby="why">
        <div className="ft-wrap ft-why">
          <div className="ft-why-text">
            <h2 id="why">Why We Built FindTaxCalculator</h2>
            <p className="ft-why-lead">A slab table lists the rates. It does not tell you what reaches your bank account.</p>
            <p>
              Salaried people in Pakistan often need a quick answer to a practical question: how much tax will come out
              of this salary, and what is left? Finding it means choosing the right year, applying several rates to
              different parts of the income and checking for a surcharge.
            </p>
            <p>
              FindTaxCalculator brings those steps into one place, so that you can see an estimate, understand how it
              is built up and check it against official information.
            </p>
          </div>
          <ul className="ft-challenges">
            {challenges.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3 id={slug(item.title)}>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" data-tone="soft" aria-labelledby="mission">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="mission">Our Mission and Approach</h2>
            <p>
              To make salary income tax easier to understand, with tools that are straightforward to use and honest
              about what they cover.
            </p>
          </div>
          <ul className="ft-cards">
            {mission.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 id={slug(item.title)}>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" aria-labelledby="principles">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="principles">What Guides Every Tool</h2>
          </div>
          <ul className="ft-principles">
            {principles.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3 id={slug(item.title)}>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" data-tone="tint" aria-labelledby="calculators">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="calculators">Our Calculators</h2>
            <p>Two salary tax calculators are available today. Choose the one that fits your situation.</p>
          </div>
          <ul className="ft-tools">
            {tools.map((tool) => (
              <li key={tool.id}>
                <Link className="ft-tool" href={tool.href}>
                  <span className="ft-icon">
                    <Icon name={tool.id === "multi-year-calculator" ? "calendar" : "calculator"} size={22} />
                  </span>
                  <h3 id={tool.id}>{tool.name}</h3>
                  <p>{tool.description}</p>
                  {coverage[tool.id] ? <p className="ft-tool-cover">{coverage[tool.id]}</p> : null}
                  <span className="ft-tool-go">Open calculator</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" aria-labelledby="how-it-works">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="how-it-works">How Our Calculators Work</h2>
          </div>
          <ol className="ft-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="ft-step-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 id={slug(step.title)}>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ft-band" data-tone="tint" aria-labelledby="accuracy">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="accuracy">How We Keep Information Accurate</h2>
            <p>
              How the numbers are worked out, where they come from, how the pages are kept up to date and how mistakes are
              fixed. Our results are estimates, not tax advice.
            </p>
          </div>
          <ul className="ft-cards">
            {accuracy.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 id={slug(item.title)}>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="ft-accuracy-note">
            Write to <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> to report an error. See also the{" "}
            <Link href="/income-tax-slabs">income tax slabs we apply</Link> and our <Link href="/faqs">tax FAQs</Link>.
          </p>
        </div>
      </section>

      <section className="ft-band" data-tone="soft" aria-labelledby="information">
        <div className="ft-wrap ft-sources">
          <div className="ft-sources-text">
            <h2 id="information">Our Information Approach</h2>
            <p>
              The calculators apply the salaried-person schedules of the Finance Acts as we have implemented them.
              Results are estimates and leave out special reliefs, tax credits, other income and super tax.
            </p>
            <p>
              Tax rules change, so check anything important against official sources or with a qualified tax adviser.
              If you spot a figure that looks wrong, tell us at{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
            </p>
            <p>
              FindTaxCalculator is an independent website. It is not part of, or authorised by, the FBR or the
              Government of Pakistan. See our <Link href="/terms-of-use">Terms of Use</Link>.
            </p>
          </div>
          <ul className="ft-source-list">
            {sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer noopener">
                  <span className="ft-icon">
                    <Icon name="book" size={22} />
                  </span>
                  <span>
                    <strong>{source.name}</strong>
                    <small>{source.text}</small>
                  </span>
                  <span className="ft-source-out">
                    <Icon name="external" size={19} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedPages keys={["guideSlabs", "guideDeductions", "guideFiling", "faqs"]} />
      <CtaBand
        title="Start Understanding Your Income Tax Today"
        text="Choose a calculator that matches your needs and explore your estimated tax and take-home salary."
      >
        <Link className="ft-cta-button" href="/#explore-calculators">
          Explore Calculators
        </Link>
      </CtaBand>
    </main>
  );
}
