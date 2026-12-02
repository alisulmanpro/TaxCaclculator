import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/app/components/info/PageHero";
import { LinkCards } from "@/app/components/info/parts";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/** Shown for every address that does not exist. Served with status 404, inside the shared header and footer. */
export default function NotFound() {
  return (
    <main id="main" className="ft-page">
      <PageHero
        eyebrow="Error 404"
        title="We can’t find that page"
        description="The address may have a typo, or the page may have moved. These pages will get you back on track."
        actions={
          <>
            <Link className="ph-button" href="/">
              Go to the calculator
            </Link>
            <Link className="ph-button ph-button-ghost" href="/sitemap">
              Browse the sitemap
            </Link>
          </>
        }
      />
      <div className="ft-wrap ft-linkcards-wrap" style={{ paddingTop: 32 }}>
        <h2>Popular pages</h2>
        <LinkCards
          items={[
            { href: "/", title: "Salary tax calculator", text: "Tax and take-home pay for one salary.", icon: "calculator" },
            { href: "/multi-year-calculator", title: "Multi-year calculator", text: "Job changes and raises across fiscal years.", icon: "calendar" },
            { href: "/income-tax-slabs", title: "Income tax slabs", text: "Rates and bands for each fiscal year.", icon: "chart" },
            { href: "/faqs", title: "FAQs", text: "Short answers about the calculators.", icon: "info" },
          ]}
        />
      </div>
    </main>
  );
}
