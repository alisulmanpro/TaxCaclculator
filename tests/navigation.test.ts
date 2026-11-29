import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { mainNav, menuContains } from "../lib/navigation.ts";
import { toolCategories } from "../lib/tools-directory.ts";

const menus = mainNav.flatMap((item) => (item.type === "menu" ? [item] : []));
const allLinks = mainNav.flatMap((item) =>
  item.type === "menu"
    ? [...(item.href ? [item.href] : []), ...item.groups.flatMap((g) => g.links.map((l) => l.href))]
    : [item.href],
);

test("the menu has exactly the six top-level items, in order", () => {
  assert.deepEqual(
    mainNav.map((item) => item.label),
    ["Home", "Calculators", "Tax Guides", "FAQ", "About Us", "Contact Us"],
  );
});

test("Tax Guides is a link with a dropdown of four items; Calculators only opens", () => {
  const [calculators, guides] = menus;
  assert.equal(calculators.href, undefined);
  assert.ok(guides.href);
  assert.deepEqual(
    guides.groups.flatMap((g) => g.links.map((l) => l.label)),
    ["Tax Guides", "Tax Slabs", "Terms and Conditions", "Privacy Policy"],
  );
});

test("every calculator in the directory is in the Calculators menu", () => {
  const hrefs = menus[0].groups.flatMap((g) => g.links.map((l) => l.href));
  for (const tool of toolCategories.flatMap((c) => c.tools)) assert.ok(hrefs.includes(tool.href), tool.href);
});

test("every menu link points to a page that exists", () => {
  for (const href of allLinks) {
    const path = href.split("#")[0] || "/";
    const file = new URL(`../app${path === "/" ? "" : path}/page.tsx`, import.meta.url);
    assert.ok(existsSync(file), `${href} has no page`);
  }
});

test("every section a menu link points to exists on the page", () => {
  const sources = ["FaqSection", "ExploreCalculatorsSection", "TaxSlabsSection"]
    .map((name) => readFileSync(new URL(`../app/components/sections/${name}.tsx`, import.meta.url), "utf8"))
    .join("\n");
  for (const href of allLinks.filter((h) => h.includes("#"))) {
    assert.ok(sources.includes(`id="${href.split("#")[1]}"`), `${href} has no section`);
  }
});

test("the current menu is marked, but not on the home page", () => {
  const [calculators, guides] = menus;
  assert.equal(menuContains(calculators, "/"), false);
  assert.equal(menuContains(calculators, "/multi-year-calculator"), true);
  assert.equal(menuContains(guides, "/"), false);
  assert.equal(menuContains(guides, "/privacy-policy"), true);
  assert.equal(menuContains(guides, "/tax-guides/filing-your-tax-return"), true);
  assert.equal(menuContains(guides, "/about"), false);
});
