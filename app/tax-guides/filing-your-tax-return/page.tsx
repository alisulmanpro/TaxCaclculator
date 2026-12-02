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
 * An overview of the filing process, checked against the FBR's published due dates and press releases.
 * It names no fee, form number or penalty amount: those change. When the wording changes, update
 * `pageDates.guideFiling` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("guideFiling");

const sections: DocSection[] = [
  {
    id: "do-you-file",
    title: "Check whether you need to file",
    body: (
      <>
        <p>
          The Income Tax Ordinance lists who must file an annual return, and that list can change. Tax that your employer
          deducts from your salary is not the same thing as filing a return. If you are not sure whether the rules apply
          to you, read the FBR’s guidance or ask a qualified tax adviser.
        </p>
      </>
    ),
  },
  {
    id: "register",
    title: "Register with the FBR",
    body: (
      <>
        <p>
          Returns are filed online on the FBR’s <ExternalLink href="https://iris.fbr.gov.pk/">IRIS portal</ExternalLink>.
          If you have never filed, you first register there as an individual to get a National Tax Number (NTN) and
          login details. If you already have an NTN but no login, the portal has an enrolment option.
        </p>
        <p>Use only the official FBR website for registration and never share your login with anyone you do not trust.</p>
      </>
    ),
  },
  {
    id: "documents",
    title: "Gather your documents",
    body: (
      <>
        <p>Having these ready makes the return quicker to complete:</p>
        <ul>
          <li>your salary certificate or tax deduction statements from each employer for the year;</li>
          <li>records of any other income, such as rent or bank profit;</li>
          <li>receipts and certificates for any relief you plan to claim;</li>
          <li>details of your assets and liabilities, because the return comes with a wealth statement.</li>
        </ul>
      </>
    ),
  },
  {
    id: "complete",
    title: "Complete the return on IRIS",
    body: (
      <>
        <p>
          Log in to IRIS, choose the return for the correct tax year and fill it in. In recent years the FBR has issued
          simplified electronic forms for salaried individuals, and the portal shows the form that fits your case. Check
          that the figures match your documents.
        </p>
      </>
    ),
  },
  {
    id: "submit",
    title: "Pay any tax due and submit",
    body: (
      <>
        <p>
          If the return shows tax still to pay after what was withheld, pay it through the FBR’s payment options and
          then submit the return. Keep the acknowledgement that IRIS gives you.
        </p>
      </>
    ),
  },
  {
    id: "deadline",
    title: "The deadline",
    body: (
      <>
        <p>
          The FBR lists <strong>30 September</strong> as the due date for an individual’s return for the tax year that
          ended on 30 June. Filing late can bring penalties and late-filer status. The FBR has said it grants extensions
          only in specific cases, so do not rely on one.
        </p>
        <Callout title="Check the current notice" tone="warm">
          <p>
            Due dates and procedures can change. Read the latest notices on the{" "}
            <ExternalLink href="https://www.fbr.gov.pk/">FBR website</ExternalLink> before you file.
          </p>
        </Callout>
      </>
    ),
  },
];

export default function FilingYourTaxReturnPage() {
  const page = pages.guideFiling;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("guideFiling", "Home", [], "guides")} />
      <PageHero
        eyebrow="Tax guide"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: pages.guides.navLabel, href: pages.guides.path },
          { label: page.navLabel },
        ]}
        updated={{ iso: pageDates.guideFiling, label: longDate(pageDates.guideFiling) }}
        features={[
          { icon: "info", label: "An overview, not tax advice" },
          { icon: "shield", label: "FindTaxCalculator does not file returns" },
        ]}
      />
      <LegalDocument sections={sections} label="Filing your tax return" />
      <RelatedPages keys={["guideDeductions", "slabs", "faqs", "home"]} sources />
      <CtaBand
        title="Know your estimate before you file"
        text="Use the calculator to estimate the tax on your salary, then compare it with your employer’s statement."
      >
        <Link className="ft-cta-button" href="/">
          Open the calculator
        </Link>
      </CtaBand>
    </main>
  );
}
