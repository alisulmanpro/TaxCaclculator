import type { Metadata } from "next";
import JsonLd from "@/app/components/seo/JsonLd";
import PageHero from "@/app/components/info/PageHero";
import { LinkCards } from "@/app/components/info/parts";
import { posts } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";

/*
 * There are no blog posts yet, and this page says so. It stays out of search results and out of the
 * sitemap until lib/content.ts has posts: then remove `robots` below and list the posts here.
 */

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles from FindTaxCalculator. There are no posts yet; the tax guides are the best place to start.",
  alternates: { canonical: "/blog" },
  robots: { index: posts.length > 0, follow: true },
};

export default function BlogPage() {
  return (
    <main id="main" className="ft-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Blog",
          url: absoluteUrl("/blog"),
          isPartOf: { "@type": "WebSite", url: site.url },
        }}
      />
      <PageHero
        eyebrow="Blog"
        title="Blog"
        description="We have not published any blog posts yet. Until we do, our tax guides explain the topics people ask about most."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />
      <div className="ft-wrap ft-linkcards-wrap" style={{ paddingTop: 32 }}>
        <h2>Read these instead</h2>
        <LinkCards
          items={[
            {
              href: "/tax-guides/income-tax-slabs",
              title: "Income Tax Slabs & System",
              text: "How progressive slabs work, with a worked example.",
              icon: "book",
            },
            {
              href: "/tax-guides/tax-deductions-and-credits",
              title: "Tax Deductions & Credits",
              text: "How deductions, credits and exemptions differ.",
              icon: "scale",
            },
            {
              href: "/tax-guides/filing-your-tax-return",
              title: "Filing Your Tax Return",
              text: "The main steps of filing with the FBR.",
              icon: "document",
            },
            {
              href: "/income-tax-slabs",
              title: "Income Tax Slabs",
              text: "Rates and bands for every fiscal year.",
              icon: "chart",
            },
          ]}
        />
      </div>
    </main>
  );
}
