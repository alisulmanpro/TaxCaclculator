import { pages, type PageKey } from "@/lib/site";
import { ExternalLink, LinkCards } from "./parts";
import type { IconName } from "./icons";

/*
 * "Related pages" band at the end of an information page: links to other pages of the site, named and described
 * by the pages themselves (lib/site.ts). With `sources`, a short line also points to the official references.
 */

const icons: Record<PageKey, IconName> = {
  home: "calculator",
  multiYear: "calendar",
  slabs: "chart",
  guides: "book",
  guideSlabs: "book",
  guideDeductions: "book",
  guideFiling: "book",
  faqs: "info",
  about: "info",
  contact: "mail",
  privacy: "shield",
  terms: "shield",
  sitemap: "globe",
};

export default function RelatedPages({
  keys,
  title = "Related pages",
  sources = false,
}: {
  keys: PageKey[];
  title?: string;
  sources?: boolean;
}) {
  return (
    <section className="ft-band ft-related" data-tone="soft" aria-labelledby="related-pages">
      <div className="ft-wrap">
        <div className="ft-band-head">
          <h2 id="related-pages">{title}</h2>
        </div>
        <LinkCards
          items={keys.map((key) => ({
            href: pages[key].path,
            title: pages[key].navLabel,
            text: pages[key].lead,
            icon: icons[key],
          }))}
        />
        {sources ? (
          <p className="ft-related-sources">
            Official sources: the <ExternalLink href="https://www.fbr.gov.pk/">Federal Board of Revenue</ExternalLink>, the{" "}
            <ExternalLink href="https://iris.fbr.gov.pk/">FBR IRIS portal</ExternalLink> and{" "}
            <ExternalLink href="https://pakistancode.gov.pk/">Pakistan Code</ExternalLink>. FindTaxCalculator is an
            independent website and is not part of the FBR.
          </p>
        ) : null}
      </div>
    </section>
  );
}
