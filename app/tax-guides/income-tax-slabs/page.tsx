import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages } from "@/lib/site";
import { TAX_RULES, calculateTax, currency, type FiscalYear } from "@/lib/tax";

/*
 * Educational text only. The worked example is computed by the calculator's own engine.
 * When the wording changes, update `pageDates.guideSlabs` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("guideSlabs");

const exampleYear: FiscalYear = "2026";
const example = (() => {
  const monthly = 200_000;
  const result = calculateTax({ income: monthly * 12, year: exampleYear });
  return { monthly, ...result };
})();

const surchargeYears = (["2024", "2025"] as const).map((year) => ({
  label: `FY ${year}–${String(Number(year) + 1).slice(-2)}`,
  percent: Math.round(TAX_RULES[year].surcharge * 100),
}));

const sections: DocSection[] = [
  {
    id: "progressive-tax",
    title: "What progressive slabs mean",
    body: (
      <>
        <p>
          Pakistan taxes salary income in bands, called slabs. Each slab has its own rate, and the rates rise as income
          rises. The important point is that a rate applies only to the income inside its slab. Earning enough to enter
          a higher slab does not make all of your income taxed at the higher rate.
        </p>
        <p>
          The first slab is usually taxed at 0%, which is why people on lower salaries pay little or no income tax. The
          full list of bands and rates for each year is on our <Link href="/income-tax-slabs">income tax slabs</Link>{" "}
          page.
        </p>
      </>
    ),
  },
  {
    id: "fiscal-year",
    title: "Fiscal year and tax year",
    body: (
      <>
        <p>
          Income is taxed by fiscal year, which runs from 1 July to 30 June. Salary earned in January belongs to the
          fiscal year that ends the following June, not to the calendar year. The FBR names a fiscal year by the year
          in which it ends, so 1 July 2026 to 30 June 2027 is tax year 2027.
        </p>
        <p>
          Slabs are set by each year’s Finance Act and can change from one fiscal year to the next. Choose the right
          year before reading a rate or using a calculator.
        </p>
      </>
    ),
  },
  {
    id: "salaried-schedule",
    title: "The salaried schedule",
    body: (
      <>
        <p>
          The Income Tax Ordinance has a separate rate schedule for salaried individuals, which applies when most of a
          person’s taxable income is salary. The Ordinance defines exactly how much “most” is, and that definition can
          change, so check the current wording if your income mixes salary with business or other income.
        </p>
        <p>
          Our calculators are built for the salaried schedule. They do not handle business income, rental income or
          other sources.
        </p>
      </>
    ),
  },
  {
    id: "worked-example",
    title: "A worked example",
    body: (
      <>
        <p>
          Take a salary of {currency(example.monthly)} a month in FY 2026–27, with no bonus. The annual income is{" "}
          {currency(example.income)}. Here is how the slabs share it out.
        </p>
        <div className="ft-table-wrap">
          <table>
            <caption className="sr-only">Tax by slab for an annual income of {currency(example.income)}</caption>
            <thead>
              <tr>
                <th scope="col">Part of income taxed</th>
                <th scope="col">Rate</th>
                <th scope="col">Tax</th>
              </tr>
            </thead>
            <tbody>
              {example.bands
                .filter((band) => band.income > 0)
                .map((band) => (
                  <tr key={band.lower}>
                    <th scope="row">{currency(band.income)}</th>
                    <td>{`${Math.round(band.rate * 10) / 10}%`}</td>
                    <td>{currency(band.tax)}</td>
                  </tr>
                ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>
                  Annual tax
                </th>
                <td>{currency(example.tax)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p>
          That is {currency(example.tax / 12)} a month, or {(Math.round(example.effective * 10) / 10).toString()}% of the
          income. Your take-home pay before any other deductions is {currency(example.takeHome)} a year. This example
          comes from the same code as the calculator, so the calculator gives the same answer for the same inputs.
        </p>
      </>
    ),
  },
  {
    id: "surcharge",
    title: "The surcharge",
    body: (
      <>
        <p>
          Some years add a surcharge for high earners, calculated as a percentage of the tax. In our calculators it
          applies when taxable income is above {currency(10_000_000)}:
        </p>
        <ul>
          {surchargeYears.map((year) => (
            <li key={year.label}>
              {year.label}: {year.percent}% of the tax
            </li>
          ))}
          <li>FY 2026–27: none</li>
        </ul>
      </>
    ),
  },
  {
    id: "not-included",
    title: "What the estimates leave out",
    body: (
      <>
        <Callout title="Estimates, not a tax assessment" tone="warm">
          <p>
            Results leave out tax credits, special reliefs, other income and super tax. Read{" "}
            <Link href="/tax-guides/tax-deductions-and-credits">Tax Deductions &amp; Credits</Link> to see why that
            matters, and check anything important with the <ExternalLink href="https://www.fbr.gov.pk/">FBR</ExternalLink>{" "}
            or a qualified adviser.
          </p>
        </Callout>
      </>
    ),
  },
];

export default function IncomeTaxSlabsGuidePage() {
  const page = pages.guideSlabs;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("guideSlabs", "Home", [], "guides")} />
      <PageHero
        eyebrow="Tax guide"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: pages.guides.navLabel, href: pages.guides.path },
          { label: page.navLabel },
        ]}
        updated={{ iso: pageDates.guideSlabs, label: longDate(pageDates.guideSlabs) }}
      />
      <LegalDocument sections={sections} label="Income tax slabs and system" />
      <RelatedPages keys={["slabs", "home", "guideDeductions", "guideFiling"]} sources />
      <CtaBand title="Try it with your own salary" text="The salary tax calculator shows your tax slab by slab, and your take-home pay.">
        <Link className="ft-cta-button" href="/">
          Open the calculator
        </Link>
      </CtaBand>
    </main>
  );
}
