import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import { Icon } from "@/app/components/info/icons";
import PageHero from "@/app/components/info/PageHero";
import { Callout, LinkCards } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages, site } from "@/lib/site";

/*
 * Email only, on purpose: there is no contact form. No response time is promised, because nothing
 * here can guarantee one. When the wording changes, update `pageDates.contact` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("contact");

export default function ContactPage() {
  const page = pages.contact;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("contact", "Home")} />
      <PageHero
        eyebrow="Get in touch"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.contact, label: longDate(pageDates.contact) }}
      />

      <div className="ft-wrap">
        <div className="ft-contact">
          <section className="ft-contact-card" aria-labelledby="email-us">
            <h2 id="email-us">Email us</h2>
            <p className="ft-contact-address">
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </p>
            <p>Writing opens your own email app. We are based in {site.country} and the site is for all Pakistan provinces.</p>
            <a className="ft-button" href={`mailto:${site.contactEmail}`}>
              <Icon name="mail" size={19} />
              Write an email
            </a>
          </section>

          <section className="ft-contact-card" aria-labelledby="before-you-write">
            <h2 id="before-you-write">To help us answer</h2>
            <ul>
              <li>Say which calculator and fiscal year you used.</li>
              <li>For a figure that looks wrong, include the salary, bonus and deductions you entered.</li>
              <li>Tell us what result you expected and why.</li>
            </ul>
          </section>
        </div>

        <Callout title="Please do not send personal tax documents" tone="warm">
          <p>
            Leave out your CNIC, NTN, bank details, passwords and tax returns. We cannot give tax or legal advice, and
            we cannot look up or change your FBR account. See our <Link href="/privacy-policy">Privacy Policy</Link> for
            how email is handled.
          </p>
        </Callout>

        <div className="ft-linkcards-wrap">
          <h2>You may find the answer here</h2>
          <LinkCards
            items={[
              { href: "/faqs", title: "FAQs", text: "Answers about the calculators and tax slabs.", icon: "info" },
              { href: "/income-tax-slabs", title: "Income tax slabs", text: "Rates and bands for each fiscal year.", icon: "chart" },
              { href: "/about", title: "About us", text: "What the site does and does not cover.", icon: "book" },
              { href: "/terms-of-use", title: "Terms of use", text: "The limits of the estimates.", icon: "scale" },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
