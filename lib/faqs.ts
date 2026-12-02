// FAQ content. These items are shown on the page AND written into the FAQPage
// structured data, so Google can show them as rich results. Edit them here.
// Keep answers plain text (no HTML) and keep them identical to what the page shows.

import { TAX_RULES, type FiscalYear } from "./tax.ts";

/** `more` is an optional link shown under the answer (not part of the structured data). */
export type Faq = { q: string; a: string; more?: { href: string; label: string } };

const amount = (value: number) => value.toLocaleString("en-US");

/** One year's salaried slabs in words, read from lib/tax.ts so the answer cannot drift from the calculator. */
function slabAnswer(year: FiscalYear) {
  const { limits, rates, surcharge } = TAX_RULES[year];
  const bands = limits.map((upper, index) => {
    const rate = `${Math.round(rates[index] * 1000) / 10}%`;
    if (index === 0) return `${rate} up to Rs. ${amount(upper)}`;
    const lower = limits[index - 1];
    if (upper === Infinity) return `${rate} above Rs. ${amount(lower)}`;
    return `${rate} on Rs. ${amount(lower + 1)}–${amount(upper)}`;
  });
  const extra = surcharge
    ? `A surcharge of ${Math.round(surcharge * 100)}% of the tax also applies when taxable income is above Rs. 10,000,000.`
    : "No surcharge applies to salaried persons this year.";
  return `${bands.join("; ")}. Each rate applies only to the income inside its band. ${extra}`;
}

export const singleYearFaqs: Faq[] = [
  {
    q: "What are the income tax slabs in Pakistan for FY 2026-2027?",
    a: `For FY 2026–2027 (1 July 2026 – 30 June 2027), the salaried-person slabs are: ${slabAnswer("2026")} The calculator applies these automatically when you pick FY 2026–27.`,
  },
  {
    q: "What were Pakistan's income tax brackets for FY 2025-2026?",
    a: `For FY 2025–2026 (1 July 2025 – 30 June 2026), the salaried-person slabs are: ${slabAnswer("2025")} Select FY 2025–26 in the calculator to see your tax under these rates.`,
  },
  {
    q: "How do I calculate income tax on my salary in Pakistan?",
    a: "Enter your monthly gross salary and pick the fiscal year. The calculator multiplies the salary by 12, adds any annual bonus, and applies that year's salaried-person slabs. It shows monthly and annual tax, net income, and your effective and marginal tax rates.",
  },
  {
    q: "How much tax will I pay on my salary in Pakistan?",
    a: "That depends on your gross monthly salary and the fiscal year. Type your salary into the calculator to see monthly tax, annual tax and your effective tax rate for any fiscal year from 2020–21 to 2026–27.",
  },
  {
    q: "What will my take-home salary be after tax?",
    a: "The result table shows your monthly and annual net income, which is your take-home pay. It is your gross income minus income tax and minus any monthly deductions you enter, such as provident fund or EOBI. Those deductions do not reduce the income that is taxed.",
  },
  {
    q: "Can I compare income tax across multiple years in Pakistan?",
    a: "Yes. In the single-year calculator, choose a second fiscal year under “Compare with”. For salary changes across several years, open the Multi-Year Calculator at /multi-year-calculator.",
  },
];

export const multiYearFaqs: Faq[] = [
  {
    q: "What is a Multi-Year Income Tax Calculator?",
    a: "It is a specialized tax calculator for salaried individuals in Pakistan that computes income tax and take-home pay across multiple fiscal years. Rather than assuming a single flat salary, it tracks changing compensation, promotions, and multiple employment periods across official July–June fiscal boundaries.",
  },
  {
    q: "When should I use a Multi-Year Salary Tax Calculator?",
    a: "Use it whenever your salary changed during the year, if you switched employers, received a mid-month increment, had a gap between jobs, or want to compare your tax and take-home pay across fiscal years from 2024–25 to 2026–27.",
  },
  {
    q: "How does Pakistan's 1 July to 30 June fiscal year affect my salary?",
    a: "In Pakistan, the tax year runs from 1 July to 30 June of the following year. Your income tax is calculated on the aggregate salary received within that specific 12-month period, rather than the calendar year. Earnings from January to June belong to the ending fiscal year, while earnings from July to December belong to the new fiscal year.",
  },
  {
    q: "What happens if I change jobs during a fiscal year?",
    a: "You enter each job as an independent salary period with its respective start and end dates. The calculator combines all income earned from both employers within that same 1 July – 30 June fiscal year to determine your cumulative taxable income and apply the appropriate progressive tax bracket.",
  },
  {
    q: "How does the calculator handle salary changes during the year?",
    a: "When you receive a salary increment, enter your old salary up to the effective date, and add a new period starting from the date of the raise. The calculator prorates each period based on actual calendar days and aggregates them into that fiscal year's total earnings.",
  },
  {
    q: "Why does the calculator count exact calendar days?",
    a: "Jobs often start or end in the middle of a month. Counting the exact calendar days in each salary period, instead of rounding to whole months, prorates your salary, regular bonus and deductions for that month.",
  },
  {
    q: "How is salary divided when it crosses two fiscal years?",
    a: "If a salary period extends across 30 June (for instance, 1 May to 31 August), the calculator automatically splits the period at the 30 June boundary. Days up to 30 June are allocated to the earlier fiscal year, and days from 1 July onward are allocated to the new fiscal year under its new tax rules.",
  },
  {
    q: "Which tax slabs are applied to each fiscal year?",
    a: "Each fiscal year has its own slabs set by that year's Finance Act. The calculator applies the FY 2024–25, FY 2025–26 or FY 2026–27 slabs to the income of that year. A surcharge on tax also applies to income above Rs. 10 million in FY 2024–25 (10%) and FY 2025–26 (9%), but not in FY 2026–27.",
  },
  {
    q: "Can I calculate income across multiple fiscal years?",
    a: "Yes. You can enter consecutive salary periods covering any timeframe between 1 July 2024 and 30 June 2027. The calculator sorts and groups your timeline by fiscal year, giving you a detailed year-by-year summary of gross income, tax liability, and take-home pay.",
  },
  {
    q: "How is the final tax liability determined?",
    a: "Within each fiscal year, salary and regular bonuses are added up to give annual taxable income, and that year's progressive rates are applied to it. Monthly deductions are then subtracted, together with the tax, to estimate your take-home pay; they do not reduce the taxable income.",
  },
];

/**
 * General questions about income tax in Pakistan, shown on the FAQs page (/faqs). They name no rate, amount,
 * form number or penalty, because those change every year. The calculators' own questions (above) stay on the
 * calculator pages. Facts match the tax guides: fiscal year 1 July – 30 June, the FBR's 30 September due date
 * for individuals, registration and returns on IRIS.
 */
export const generalTaxFaqs: Faq[] = [
  {
    q: "What is income tax in Pakistan?",
    a: "Income tax is a tax on the income a person earns in a year. It is charged under the Income Tax Ordinance, 2001, and collected by the Federal Board of Revenue (FBR). Salary, business profit, rent and some other income are taxed under different rules.",
  },
  {
    q: "Who pays income tax on a salary?",
    a: "A salaried person pays tax on the part of the year's salary that falls above the first, 0% slab. The slabs are set each year by the Finance Act, so whether you pay tax, and how much, depends on your annual salary and on the fiscal year.",
  },
  {
    q: "What is a fiscal year and what is a tax year?",
    more: { href: "/income-tax-slabs", label: "See the slabs for each fiscal year" },
    a: "Pakistan's fiscal year runs from 1 July to 30 June. The FBR names the tax year after the year in which the fiscal year ends, so 1 July 2026 to 30 June 2027 is tax year 2027. Salary earned in January belongs to the fiscal year that ends the following June.",
  },
  {
    q: "What are income tax slabs?",
    more: { href: "/tax-guides/income-tax-slabs", label: "Read the guide to tax slabs" },
    a: "Slabs are income bands, each with its own rate. A rate applies only to the income that falls inside its band, so earning enough to reach a higher band does not put all of your income into the higher rate.",
  },
  {
    q: "Are the slabs different for salaried people?",
    more: { href: "/income-tax-slabs", label: "See the salaried-person slabs" },
    a: "Yes. The Income Tax Ordinance has a separate rate schedule for salaried individuals, which applies when most of a person's taxable income is salary. Other income, such as business profit, follows other rules.",
  },
  {
    q: "How is tax on a salary worked out?",
    more: { href: "/", label: "Open the salary tax calculator" },
    a: "Add up the salary for the fiscal year, including any bonus, to get the annual income. Then apply each slab to the part of the income inside it and add the results. Our salary tax calculator does these steps and shows the tax slab by slab.",
  },
  {
    q: "Does my employer deduct tax from my salary?",
    a: "Employers withhold income tax from salaries as the law requires and pass it to the FBR. The amount withheld is an advance payment. The final tax for the year is settled when the return is filed.",
  },
  {
    q: "Do I still need to file a return if tax is deducted from my salary?",
    a: "Withholding does not by itself take the place of a return. Who must file is set by law and by FBR notices, and the rules change, so check the latest FBR notice or ask a qualified adviser about your case.",
  },
  {
    q: "What is an NTN?",
    more: { href: "/tax-guides/filing-your-tax-return", label: "Read how to file your return" },
    a: "An NTN is a National Tax Number, the number the FBR uses to identify a taxpayer. You register for it on the FBR's online portal, IRIS, which is also where income tax returns are filed.",
  },
  {
    q: "What is IRIS?",
    more: { href: "/tax-guides/filing-your-tax-return", label: "Read how to file your return" },
    a: "IRIS is the FBR's online portal. Taxpayers use it to register, file returns, pay tax and see their records. Always use the FBR's own website to reach it.",
  },
  {
    q: "When is the deadline to file an individual income tax return?",
    more: { href: "/tax-guides/filing-your-tax-return", label: "Read the filing guide" },
    a: "The FBR lists 30 September as the due date for an individual's return for the tax year that ended on 30 June. The FBR has said it grants extensions only in specific cases, so do not rely on one. Read the latest FBR notice before you file.",
  },
  {
    q: "What happens if I file my return late?",
    a: "Filing late can bring penalties and late-filer status, which has further consequences. The exact amounts and effects are set by law and change, so check them on the FBR website.",
  },
  {
    q: "What is the difference between a deduction, an exemption and a tax credit?",
    more: { href: "/tax-guides/tax-deductions-and-credits", label: "Read the guide to deductions and credits" },
    a: "A deduction lowers the income that is taxed. An exemption removes some income from tax altogether. A credit lowers the tax itself. The relief you can claim depends on the law for that year. Our guide on tax deductions and credits explains the three terms.",
  },
  {
    q: "What is the difference between gross salary and take-home pay?",
    more: { href: "/multi-year-calculator", label: "Compare years with the multi-year calculator" },
    a: "Gross salary is the amount before anything is taken off. Take-home pay is what reaches you after income tax and other deductions, such as a provident fund contribution. Our calculators show both.",
  },
  {
    q: "Is FindTaxCalculator an official FBR service?",
    more: { href: "/about#accuracy", label: "How we keep information accurate" },
    a: "No. FindTaxCalculator is an independent website. It is not part of the FBR and does not file returns, give tax advice or hold your tax records. Its results are estimates, so check anything important with the FBR or a qualified adviser.",
  },
];
