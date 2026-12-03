import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import { Icon, type IconName } from "@/app/components/info/icons";
import PageHero from "@/app/components/info/PageHero";
import SourceMark from "@/app/components/info/SourceMark";
import { Callout, ContactCta, ExternalLink } from "@/app/components/info/parts";
import { generalTaxFaqs } from "@/lib/faqs";
import { officialSources } from "@/lib/official-sources";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages, site, type PageKey } from "@/lib/site";
import { TAX_RULES, currency, fiscalLabel } from "@/lib/tax";

/*
 * The Tax Guides index. The facts in the "at a glance" box are read from lib/tax.ts (the rules the calculators use),
 * so they cannot drift. Names and descriptions of the guides come from lib/site.ts. When the text changes, update
 * `pageDates.guides` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("guides");

const guides: { key: PageKey; icon: IconName }[] = [
  { key: "guideSlabs", icon: "book" },
  { key: "guideDeductions", icon: "calculator" },
  { key: "guideFiling", icon: "info" },
];

/** Questions of the FAQs page that are most useful before reading a guide. */
const popular = [
  "What are income tax slabs?",
  "How is tax on a salary worked out?",
  "What is an NTN?",
  "When is the deadline to file an individual income tax return?",
  "What is the difference between a deduction, an exemption and a tax credit?",
  "What is the difference between gross salary and take-home pay?",
];

export default function TaxGuidesPage() {
  const page = pages.guides;
  const { limits, rates } = TAX_RULES["2026"];
  const topRate = rates[rates.length - 1];
  const topFrom = limits[limits.length - 2];
  const questions = generalTaxFaqs.filter((faq) => popular.includes(faq.q));

  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("guides", "Home")} />
      <PageHero
        eyebrow="Plain-English tax guidance"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.guides, label: longDate(pageDates.guides) }}
        features={[
          { icon: "book", label: "Three guides" },
          { icon: "shield", label: "Official sources linked" },
          { icon: "check", label: "Free to use" },
        ]}
      />

      <section className="ft-band" aria-labelledby="start-here">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="start-here">Start Here</h2>
            <p>Three guides for anyone who earns a salary in Pakistan. Read them in this order or pick the one you need.</p>
          </div>
          <ul className="ft-tools" data-cols="3">
            {guides.map(({ key, icon }) => (
              <li key={key}>
                <Link className="ft-tool" href={pages[key].path}>
                  <span className="ft-icon">
                    <Icon name={icon} size={22} />
                  </span>
                  <h3 id={key}>{pages[key].navLabel}</h3>
                  <p>{pages[key].lead}</p>
                  <span className="ft-tool-go">Read guide</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" data-tone="soft" aria-labelledby="glance-title">
        <div className="ft-wrap ft-glance">
          <div className="ft-glance-card">
            <h2 id="glance-title">FY {fiscalLabel("2026")} at a Glance</h2>
            <dl>
              <div>
                <dt>Tax year</dt>
                <dd>1 July 2026 – 30 June 2027</dd>
              </div>
              <div>
                <dt>Salaried zero-rate band</dt>
                <dd>First {currency(limits[0])}</dd>
              </div>
              <div>
                <dt>Top salaried rate</dt>
                <dd>
                  {Math.round(topRate * 100)}% above {currency(topFrom)}
                </dd>
              </div>
            </dl>
            <p>
              <Link href={pages.slabs.path}>See the slabs for every fiscal year</Link>
            </p>
          </div>

          <div className="ft-glance-faq">
            <h2 id="popular-questions">Popular Questions</h2>
            <div className="ft-faq-list">
              {questions.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                  {faq.more ? (
                    <p className="ft-faq-more">
                      <Link href={faq.more.href}>{faq.more.label}</Link>
                    </p>
                  ) : null}
                </details>
              ))}
            </div>
            <p className="ft-glance-more">
              <Link href={pages.faqs.path}>All income tax questions</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="ft-band" aria-labelledby="official-resources">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="official-resources">Official Resources</h2>
            <p>
              Check anything important at the source. Last reviewed: {site.officialResourcesLastReviewed}.
            </p>
          </div>
          <ul className="ft-source-list ft-source-grid">
            {officialSources.map((source) => (
              <li key={source.id}>
                <a href={source.href} target="_blank" rel="noreferrer noopener">
                  <SourceMark id={source.id} />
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
          <Callout title="Educational guidance only" tone="warm">
            <p>
              These guides explain how income tax works in general. Verify deadlines and your own tax treatment with the{" "}
              <ExternalLink href="https://www.fbr.gov.pk/">FBR</ExternalLink> or a qualified tax adviser.
              FindTaxCalculator is an independent website and is not part of the FBR.
            </p>
          </Callout>
        </div>
      </section>

      <ContactCta
        title="Have a Question or Found an Issue?"
        text="Need help with a calculator or a guide, spotted something that looks wrong, or have a suggestion? Send us your feedback. We would be happy to hear from you."
      />
    </main>
  );
}
