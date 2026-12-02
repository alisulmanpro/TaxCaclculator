import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages } from "@/lib/site";

/*
 * General education only. It names kinds of relief and does not state limits or conditions, because those
 * change with every Finance Act. Do not add figures unless they are checked against the law or the FBR.
 * When the wording changes, update `pageDates.guideDeductions` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("guideDeductions");

const sections: DocSection[] = [
  {
    id: "three-things",
    title: "Deductions, credits and exemptions",
    body: (
      <>
        <p>These three words sound alike, but they work in different places.</p>
        <ul>
          <li>
            <strong>A deduction</strong> reduces the income that is taxed. Because the slabs are progressive, it saves
            tax at your highest slab rate.
          </li>
          <li>
            <strong>A tax credit</strong> reduces the tax itself, after the slabs have been applied.
          </li>
          <li>
            <strong>An exemption</strong> keeps a part of your income out of tax altogether.
          </li>
        </ul>
        <p>
          Which one a rule uses, how much it is worth and who qualifies are all set in the law, and the details change
          with the Finance Act.
        </p>
      </>
    ),
  },
  {
    id: "what-calculators-do",
    title: "What our calculators do",
    body: (
      <>
        <p>
          The calculators work out tax on your salary and bonus using the salaried slabs. They do not apply tax credits,
          rebates or exemptions, so an estimate may be higher than the tax you finally owe.
        </p>
        <p>
          The optional deductions you can enter, such as provident fund or EOBI, are monthly amounts that come out of
          your pay. They reduce your take-home salary but do not reduce the income that is taxed.
        </p>
      </>
    ),
  },
  {
    id: "examples",
    title: "Examples of reliefs in the law",
    body: (
      <>
        <p>
          Pakistan’s Income Tax Ordinance, 2001 contains a number of reliefs that can matter to salaried people. These
          examples show the kinds that exist. Whether one applies to you, and how much it is worth, depends on the
          current law and on your own circumstances.
        </p>
        <ul>
          <li>
            <strong>Charitable donations:</strong> a tax credit for gifts to approved non-profit organisations and
            certain institutions, subject to limits.
          </li>
          <li>
            <strong>Pension contributions:</strong> a tax credit for contributions to an approved pension fund, such as
            one under the Voluntary Pension System.
          </li>
          <li>
            <strong>Teachers and researchers:</strong> a rebate on the tax payable on salary for full-time teachers and
            researchers at recognised non-profit education or research institutions, under conditions.
          </li>
          <li>
            <strong>Medical allowance:</strong> part of a medical allowance can be exempt where the employer does not
            reimburse medical expenses.
          </li>
        </ul>
        <Callout title="Rules and limits change" tone="warm">
          <p>
            We deliberately do not list percentages or caps here. They differ by year and by type of relief. Read the
            current rules in the Income Tax Ordinance on <ExternalLink href="https://pakistancode.gov.pk/">Pakistan Code</ExternalLink>{" "}
            or on the <ExternalLink href="https://www.fbr.gov.pk/">FBR website</ExternalLink>, or ask a qualified tax
            adviser.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "claiming",
    title: "How reliefs are claimed",
    body: (
      <>
        <p>
          Depending on the relief, it may be handled by your employer’s payroll or claimed when you file your income tax
          return. Ask your employer which applies, and keep receipts, certificates and statements for anything you
          intend to claim.
        </p>
        <p>
          If you do need to file, see <Link href="/tax-guides/filing-your-tax-return">Filing Your Tax Return</Link>.
        </p>
      </>
    ),
  },
];

export default function TaxDeductionsAndCreditsPage() {
  const page = pages.guideDeductions;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("guideDeductions", "Home", [], "guides")} />
      <PageHero
        eyebrow="Tax guide"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: pages.guides.navLabel, href: pages.guides.path },
          { label: page.navLabel },
        ]}
        updated={{ iso: pageDates.guideDeductions, label: longDate(pageDates.guideDeductions) }}
      />
      <LegalDocument sections={sections} label="Tax deductions and credits" />
      <RelatedPages keys={["guideSlabs", "guideFiling", "home", "faqs"]} sources />
      <CtaBand
        title="Start with the slabs"
        text="See how the income tax slabs apply to your salary, then compare with any reliefs you may qualify for."
      >
        <Link className="ft-cta-button" href="/">
          Open the calculator
        </Link>
      </CtaBand>
    </main>
  );
}
