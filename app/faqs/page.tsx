import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import PageHero from "@/app/components/info/PageHero";
import { CtaBand } from "@/app/components/info/parts";
import RelatedPages from "@/app/components/info/RelatedPages";
import { generalTaxFaqs } from "@/lib/faqs";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages } from "@/lib/site";

/*
 * General questions about income tax in Pakistan (lib/faqs.ts → generalTaxFaqs). Each calculator keeps its own
 * questions on its own page, so the same questions are not repeated or marked up twice.
 */

export const metadata: Metadata = pageMetadata("faqs");

export default function FaqsPage() {
  const page = pages.faqs;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("faqs", "Home", generalTaxFaqs)} />
      <PageHero
        eyebrow="Pakistan income tax"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.faqs, label: longDate(pageDates.faqs) }}
        features={[
          { icon: "info", label: "General information, not tax advice" },
          { icon: "shield", label: "Independent of the FBR" },
        ]}
      />
      <div className="ft-wrap ft-faq">
        <section className="ft-faq-group" aria-label="Income tax questions">
          <ol className="ft-faq-list ft-faq-numbered">
            {generalTaxFaqs.map((faq) => (
              <li key={faq.q}>
                <details>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                  {faq.more ? (
                    <p className="ft-faq-more">
                      <Link href={faq.more.href}>{faq.more.label}</Link>
                    </p>
                  ) : null}
                </details>
              </li>
            ))}
          </ol>
        </section>
        <p className="ft-faq-note">
          Looking for a calculator question? Each calculator answers its own questions on its page:{" "}
          <Link href="/#faqs">salary tax calculator</Link> and <Link href="/multi-year-calculator">multi-year calculator</Link>.
        </p>
      </div>
      <RelatedPages keys={["home", "multiYear", "guideSlabs", "guideFiling"]} sources />
      <CtaBand title="Still have a question?" text="Send us an email and tell us which calculator and fiscal year you are using.">
        <Link className="ft-cta-button" href="/contact">
          Contact Us
        </Link>
      </CtaBand>
    </main>
  );
}
