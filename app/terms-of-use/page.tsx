import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import { Callout, ContactCta, ExternalLink } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages, site } from "@/lib/site";

/* When the wording changes, update `pageDates.terms` in lib/site.ts. */

export const metadata: Metadata = pageMetadata("terms");

const email = <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>;

const sections: DocSection[] = [
  {
    id: "acceptance",
    title: "Introduction and Acceptance of Terms",
    icon: "document",
    body: (
      <>
        <p>
          These Terms of Use (“Terms”) apply to your use of FindTaxCalculator.com (“the website”), including its
          calculators, tax information and related pages. “We” and “us” mean the people who run the website.
        </p>
        <p>
          By using the website you agree to these Terms. If you do not agree with them, please do not use the
          website.
        </p>
      </>
    ),
  },
  {
    id: "about-the-website",
    title: "About FindTaxCalculator",
    icon: "info",
    body: (
      <>
        <p>
          FindTaxCalculator is a free website that helps salaried people estimate Pakistan income tax and take-home
          pay. It currently offers a <Link href="/">Salary Tax Calculator</Link> and a{" "}
          <Link href="/multi-year-calculator">Multi-Year Income Tax Calculator</Link>, with supporting information.
          No account is needed.
        </p>
        <Callout title="An independent website" icon="alert">
          <p>
            FindTaxCalculator is not a government website. It is not affiliated with, endorsed by or authorised by the
            Federal Board of Revenue (FBR) or any government body.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "informational-purpose",
    title: "Informational and Educational Purpose",
    icon: "book",
    body: (
      <p>
        The website is provided for general information, education and personal planning. It does not file a tax
        return, pay tax, register you with any authority or produce an official tax assessment.
      </p>
    ),
  },
  {
    id: "no-professional-advice",
    title: "No Tax, Legal or Financial Advice",
    icon: "scale",
    body: (
      <>
        <p>
          Nothing on the website is tax, legal, accounting or financial advice, and using it does not create a
          professional or client relationship.
        </p>
        <p>
          FindTaxCalculator does not replace advice from a qualified tax adviser who knows your circumstances. Get
          professional advice before making important tax, employment or money decisions.
        </p>
      </>
    ),
  },
  {
    id: "accuracy",
    title: "Accuracy of Tax Information",
    icon: "check",
    body: (
      <>
        <p>
          The calculators apply the salaried-person tax schedules of the Finance Acts for the fiscal years offered, as
          we have implemented them from publicly available sources. The tax rates and calculator rules were last
          updated on {site.taxRatesLastUpdated}.
        </p>
        <p>
          Tax laws, FBR notifications and their interpretation can change, sometimes with effect from an earlier date.
          We aim to be accurate but cannot promise that all information is complete, current or free of errors. Check
          important points with the{" "}
          <ExternalLink href="https://www.fbr.gov.pk/">Federal Board of Revenue</ExternalLink>, the text of the law
          on <ExternalLink href="https://pakistancode.gov.pk/">Pakistan Code</ExternalLink> and the current Finance
          Act, or a qualified professional.
        </p>
        <p>If you notice a mistake, please tell us at {email}.</p>
      </>
    ),
  },
  {
    id: "calculator-results",
    title: "Calculator Results and Estimates",
    icon: "calculator",
    body: (
      <>
        <Callout title="Results are estimates" tone="warm">
          <p>
            Each result depends on the figures you enter and the tax rules built into the calculator. Your actual tax
            liability can be different.
          </p>
        </Callout>
        <p>In particular:</p>
        <ul>
          <li>The calculators do not include special reliefs, tax credits, other income or super tax.</li>
          <li>
            They use the schedule for salaried individuals, which applies where salary income exceeds 75% of taxable
            income.
          </li>
          <li>
            Monthly deductions that you enter reduce the estimated take-home pay; they do not reduce the income that
            is taxed.
          </li>
          <li>The multi-year calculator splits salary periods between fiscal years by calendar days.</li>
          <li>
            Your employer’s payroll may differ, for example because of when and how tax is withheld during the year,
            or how amounts are rounded.
          </li>
        </ul>
        <p>A result, PDF report or shared link is not a certificate, a tax return or proof of tax paid.</p>
      </>
    ),
  },
  {
    id: "user-responsibilities",
    title: "User Responsibilities",
    icon: "user",
    body: (
      <>
        <p>When you use the website, you are responsible for:</p>
        <ul>
          <li>entering accurate figures and dates, and choosing the correct fiscal year;</li>
          <li>reviewing results and checking them before you rely on them or file anything;</li>
          <li>meeting your own tax registration, filing and payment obligations; and</li>
          <li>
            deciding whom you send a share link or PDF to, because both contain the figures you entered (see our{" "}
            <Link href="/privacy-policy#calculator-inputs">Privacy Policy</Link>).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable Website Usage",
    icon: "shield",
    body: (
      <>
        <p>Use the website only for lawful purposes. You must not:</p>
        <ul>
          <li>disrupt, overload or attack the website, or try to get around its security;</li>
          <li>introduce malicious code, or probe for weaknesses without our written permission;</li>
          <li>use automated tools in a way that places an unreasonable load on the website;</li>
          <li>copy the website, frame it or present it as your own service; or</li>
          <li>present its results or content as coming from the FBR or another official source.</li>
        </ul>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    icon: "copyright",
    body: (
      <>
        <p>
          The website’s name, logo, design, original text and software belong to FindTaxCalculator or its licensors.
          You may use the calculators, share links to our pages and keep or print your own results for personal or
          internal business use.
        </p>
        <p>
          Do not republish, sell or reuse a substantial part of the website without our written permission. This does
          not limit rights you have by law, or rights under the licences of open-source components. We claim no
          ownership of legislation or official publications.
        </p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-Party Websites and External Links",
    icon: "external",
    body: (
      <p>
        The website links to other websites, including official portals, for convenience. We do not control their
        content, availability or privacy practices, and a link is not an endorsement of everything on them. Their own
        terms apply when you visit them.
      </p>
    ),
  },
  {
    id: "advertising",
    title: "Advertising and Third-Party Services",
    icon: "megaphone",
    body: (
      <p>
        The website does not show advertisements at present. We may add advertising or other third-party services in
        the future. Advertisers and providers are responsible for their own content, products and services, and the
        appearance of an advertisement would not be our recommendation. Our{" "}
        <Link href="/privacy-policy#advertising">Privacy Policy</Link> explains how advertising affects information
        and cookies.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy and Data Handling",
    icon: "eye",
    body: (
      <p>
        Calculations run in your browser. Technical request data is processed when you visit, and figures included in
        a share link reach our web server when that link is opened. The{" "}
        <Link href="/privacy-policy">Privacy Policy</Link> describes this in full.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    icon: "alert",
    body: (
      <>
        <p>
          The website is provided free of charge, “as is” and “as available”. We do not guarantee that it will always
          be available, uninterrupted or free of errors, or that a result will match an official assessment.
        </p>
        <p>
          To the extent the law allows, we are not liable for loss or damage that results from using the website or
          relying on its information or results, such as tax shortfalls, penalties, interest or financial loss.
          Nothing in these Terms removes or limits liability or consumer rights that cannot lawfully be removed or
          limited.
        </p>
      </>
    ),
  },
  {
    id: "changes-to-website",
    title: "Changes to Website and Services",
    icon: "sliders",
    body: (
      <p>
        We may add, change, suspend or remove calculators, content or features, including the fiscal years covered, at
        any time.
      </p>
    ),
  },
  {
    id: "changes-to-terms",
    title: "Changes to These Terms",
    icon: "refresh",
    body: (
      <p>
        We may update these Terms. The new version will appear on this page with a new “Last Updated” date. If you
        continue to use the website after a change, the updated Terms apply to that use.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law and Jurisdiction",
    icon: "globe",
    body: (
      <>
        <p>
          The website concerns Pakistan’s salary income tax. These Terms are governed by the laws of Pakistan, without
          affecting any mandatory protection you have under the laws of the place where you live.
        </p>
        <p>If any part of these Terms cannot be enforced, the remaining parts continue to apply.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact Information",
    icon: "mail",
    body: <p>Questions about these Terms can be sent to FindTaxCalculator at {email}.</p>,
  },
];

/** Decorative: a document with a few ticked lines. */
function DocumentArt() {
  return (
    <svg className="ft-doc-art" viewBox="0 0 340 250" aria-hidden="true" focusable="false">
      <rect x="62" y="30" width="200" height="206" rx="16" fill="#ffffff" opacity="0.12" transform="rotate(7 162 133)" />
      <rect x="64" y="16" width="200" height="218" rx="16" fill="#ffffff" />
      <rect x="90" y="44" width="92" height="12" rx="6" fill="#0f5c45" />
      <rect x="90" y="66" width="146" height="7" rx="3.5" fill="#dce7e0" />
      {[100, 134, 168].map((y) => (
        <g key={y}>
          <circle cx="101" cy={y + 6} r="11" fill="#eaf3ee" />
          <path d={`M96 ${y + 6}l3.5 3.5 6.5-7`} fill="none" stroke="#0f5c45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="122" y={y} width="114" height="7" rx="3.5" fill="#c9ddd1" />
          <rect x="122" y={y + 13} width="76" height="6" rx="3" fill="#dce7e0" />
        </g>
      ))}
      <rect x="90" y="206" width="70" height="7" rx="3.5" fill="#f28c28" />
    </svg>
  );
}

export default function TermsOfUsePage() {
  const page = pages.terms;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("terms", "Home")} />
      <PageHero
        eyebrow="Website terms & conditions"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.terms, label: longDate(pageDates.terms) }}
        features={[
          { icon: "calculator", label: "Results are estimates" },
          { icon: "scale", label: "Not tax or legal advice" },
          { icon: "info", label: "Independent of the FBR" },
        ]}
        aside={<DocumentArt />}
        decorativeAside
      />

      <LegalDocument sections={sections} label="Terms of Use" />

      <ContactCta
        title="Need Clarification About These Terms?"
        text="If anything here is unclear, send us an email and mention the section you are asking about."
      />
    </main>
  );
}
