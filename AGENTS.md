<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Development Instructions for Tax Calculator

## Project Architecture & Tech Stack
- Framework: Next.js 16.4.6 (App Router, Turbopack; Cache Components is off because Cloudflare/OpenNext does not support it yet), React 19.3.0, TypeScript.
- Styling: Tailwind CSS v4 base + hand-written CSS using design tokens (CSS variables): `app/globals.css` (all pages), `app/calculator-theme.css` and `app/components/calculator/calculator.css` (the two calculator pages), `app/components/info/*.css` (Privacy, Terms, About).
- Fonts: self-hosted in `app/fonts/` via `next/font/local` (no request to Google). Inter everywhere; Space Grotesk headings on the older placeholder pages and the sitemap only; Amiri (400 on the home page, 700 on the multi-year page) for the Quran verse.
- Charts: Recharts (`app/components/calculator/charts.tsx`). PDF: `@react-pdf/renderer`, loaded with `import()` only when "Download PDF" is clicked (`calculator/pdf/reports.tsx`).
- Calculations: standalone TypeScript modules in `lib/` (`tax.ts`, `salary-history.ts`). **Do not change tax logic without tests.**
- Design reference: the two calculator pages follow "Calculator Pages Design" below. Privacy, Terms and About follow "Information Pages". Other pages follow `design-ref/` (read `design-ref/README.md`).

## Component Organization
```
app/
  layout.tsx, page.tsx, not-found.tsx, robots.ts, sitemap.ts, manifest.ts, opengraph-image.tsx
  multi-year-calculator/page.tsx (+ opengraph-image.tsx)
  about/, terms-of-use/, privacy-policy/ (page.tsx + opengraph-image.tsx), income-tax-slabs/, faqs/, contact/, blog/ (page.tsx)
  tax-guides/
    income-tax-slabs/page.tsx, tax-deductions-and-credits/page.tsx, filing-your-tax-return/page.tsx
  components/
    calculator/  SingleYearCalculator, MultiYearCalculator, charts, ui, pdf/reports, calculator.css
    layout/      Header, Footer, CurrentYear, Logo, NavLinks, OfflineSupport, ScrollObserver, RiseOnScroll
    sections/    Hero, SectionHeader, DataSectionHeader, HomeHeroIntro, SectionNav, WhoWeAreSection, HelpSection, FaqSection, HowItWorks, CalculationMethodSection, ResourcesSection, QuranReflection, CommonSalariesSection, TaxSlabsSection, ExploreCalculatorsSection
    info/        PageHero, LegalDocument, parts, icons, info.css, page-hero.css
    seo/         JsonLd
    sitemap/     SitemapBrowser, QrDialog, icons, sitemap.css
lib/  tax.ts, salary-history.ts, format.ts, share.ts, site.ts, content.ts, faqs.ts, seo.ts, og.tsx, tools-directory.ts, navigation.ts
tests/
```

## Routes
- `/`: Single Year calculator. `/multi-year-calculator`: Multi-Year calculator. The mode tabs are real links.
- `/about`, `/terms-of-use`, `/privacy-policy`, `/contact`, `/faqs`, `/income-tax-slabs`: information pages (see "Information Pages"). `/blog`: says there are no posts yet, is `noindex` and stays out of sitemap.xml until `posts` in `lib/content.ts` has entries (then drop `robots` there).
- `/income-tax-slabs` shows the rate tables read from `lib/tax.ts`; the guide `/tax-guides/income-tax-slabs` explains how the system works. Keep them different so they do not duplicate each other.
- `/tax-guides/income-tax-slabs`, `/tax-guides/tax-deductions-and-credits`, `/tax-guides/filing-your-tax-return`: Tax guide pages.
- `/sitemap`: visitor sitemap (WordPress-style Pages / Posts). Data: `getContentGroups()` in `lib/content.ts` (pages from `lib/site.ts`, posts from `posts` there). **The Posts tab is only rendered when `posts` is not empty.** Each entry: Open, Copy link, QR dialog (`qrcode` package, made in the browser; copy image / download PNG / copy link). `app/sitemap.ts` (sitemap.xml) reads the same data. New page → add to `PAGES` in `public/sw.js` for offline use.
- All pages are statically prerendered. Calculator state is client-side only.

## Calculator Behavioral & Visibility Rules
- **Initial salary state:** both calculators start with an empty salary (`""`). No fake salaries. Placeholders: single `"Enter your Salary"`, multi `"Enter your monthly salary"`.
- **Single year:** results (hero figure, table, comparison banner, stats, insights) are hidden until a valid positive salary (≤ Rs. 1,000,000,000) is entered; the result column shows an empty-state panel. Results update live. Insights are hidden by default (`insightsOpen: false`); the Show/Hide button lives in the Insights header.
- **Multi-year:** starts with exactly one empty period. Calculation needs "Calculate taxes". Results hidden until calculated; editing any input marks results stale and hides them. Insights are visible by default after calculation.
- **Shared links (`lib/share.ts`):** "Copy shareable link" encodes the on-screen state in the query string; opening a link restores it (multi-year recalculates automatically from the restored periods). Decoding validates every value. Reset clears the query string. The canonical URL is always the clean path.
- **PDF:** generated client-side from numbers already computed by the calculators. The PDF code never calculates tax.
- **Charts:** Recharts, fed from the engine results; each chart has an `aria-label` summary and a table/legend with the same numbers.
- Tables are wrapped in `.table-scroll` / `.rtable-scroll` (horizontal scroll on mobile, no page-wide overflow).

## Calculator Pages Design (`/` and `/multi-year-calculator`)
- **Scope:** only these two routes use this design. Global CSS stays loaded after client-side navigation, so every rule in `app/calculator-theme.css` is scoped to `.fx-theme` (the page's `<main>`), `.fx-` classes, or `body:has(> main.fx-theme)`.
- **Header / footer:** one `Header` and one `Footer` on every page, styled in `app/chrome.css`. The footer has no newsletter or email form; list only links and contact details that exist (`lib/site.ts`). Footer column titles are H2.
- **Colors:** green `#0F5C45`, orange `#F28C28` (decoration only; orange text uses `#7D4300`), soft background `#F4F7F5`, light green surface `#EAF3EE`, text `#24352E`, secondary `#3F5048`, borders `#DCE7E0`. Tax figures orange, take-home green, always with a text label. Footer is dark green.
- **Layout:** `.fx-wrap` (1120px) for every block; sections are `.fx-section` with alternating tints; `SectionHeader` for headings (side rail from 1000px with `.fx-split`).
- **Type:** Inter only. Sentence-level hierarchy via `.fx-title` / `.fx-lead`; inputs at least 52px high.
- **Motion:** one hero entrance, one reveal per section (`.scroll-reveal` on the section's wrapper, not on each card), short hover/open transitions. All inside `prefers-reduced-motion: no-preference`. Exception: the two home table sections raise their pieces one at a time as you scroll (`.fx-rise` + `RiseOnScroll.tsx`).
- **Headings:** black (`#111111`) on the light surfaces of both calculator pages; text on dark green stays white.

## Main Navigation (`NavLinks.tsx`, `lib/navigation.ts`, styles in `app/chrome.css`)
- **Items, in order, and no others:** Home, Calculators (dropdown only), Tax Guides (link plus dropdown), FAQ, About Us, Contact Us.
- **Calculators dropdown:** "All Tax Calculators" (`/#explore-calculators`), then every category and tool of `lib/tools-directory.ts`.
- **Tax Guides dropdown:** Tax Guides, Tax Slabs (`/income-tax-slabs`), Terms and Conditions, Privacy Policy. There is no `/tax-guides` index page; the label opens `/tax-guides/income-tax-slabs`.
- **FAQ:** the `/faqs` page. (The home and multi-year pages keep their own `#faqs` section.)
- **Behaviour:** disclosure pattern (`aria-expanded`, no `role="menu"`). Opens on click, Enter, Space or arrow keys; one open at a time; closes on Escape, outside press, navigation and (menu bar only) tabbing away. Below 920px it is a toggled panel with expanding groups. All links are in the server HTML.
- `tests/navigation.test.ts` fails if a menu link has no page or section.

## Information Pages (`/privacy-policy`, `/terms-of-use`, `/about`, `/contact`, `/faqs`, `/income-tax-slabs`, tax guides)
- **Hero:** every information page and the 404 page start with `PageHero` (`app/components/info/PageHero.tsx`): a plain solid green hero (`#0F5C45`, white text) with a rounded breadcrumb bar (home icon, chevrons, current page highlighted), eyebrow pill, title, description, and optionally the update date, actions and feature points. No background pattern, gradient, aside card or script. Do not animate it in from opacity 0: its text is the page's LCP. Reuse it for new information pages. Breadcrumb names must match `infoPageJsonLd(key, "Home")`.
- **Documents:** pass `sections` (id, title, body) to `LegalDocument`; numbering and the contents list follow the array (`numbered={false}` for sections that are not a sequence). Keep ids stable. `LinkCards` lists links to other pages.
- **Dates:** `pageDates` in `lib/site.ts` is shown as "Last Updated" and written to sitemap.xml. Change it by hand when the wording changes.
- **Accuracy rule:** the Privacy Policy describes the code. Before adding analytics, ads (AdSense also needs a certified consent tool for EEA/UK/Swiss visitors), cookies, forms, accounts, browser storage or another third party, update that text, the summary and highlight cards, the Terms and the About page.
- **Style:** everything scoped to `.ph` (hero) or `.ft-page` / `.ft-` classes. Inter and the calculator colours. The pages are server-rendered HTML with no client code of their own: `ScrollObserver` (layout) tags their blocks (`INFO_BLOCKS`) with `.scroll-reveal` so they rise as you scroll, and the hover motion is CSS in `info.css`, all inside `prefers-reduced-motion: no-preference`. Add a new block type to `INFO_BLOCKS` to animate it.
- **Tax Guides index (`/tax-guides`):** start-here cards for the three guides, an "FY 2026–27 at a glance" box read from `lib/tax.ts`, popular questions from `generalTaxFaqs`, official resources, a disclaimer and the contact band. The "Tax Guides" menu item opens it, and the three guides show `Home / Tax Guides / <guide>` breadcrumbs (`infoPageJsonLd(key, "Home", [], "guides")`).
- **Official source logos:** the sources are in `lib/official-sources.ts`. A logo is shown only if the owner adds `public/sources/fbr.svg`, `iris.svg` or `pakistan-code.svg` (`.png`/`.webp` also work); otherwise a plain icon is used. Do not draw or recreate the logos. Keep the "independent, not part of the FBR" notices next to them.
- **Calculator pages:** the intro (`.fx-hero`, minimum height 320px from 760px wide) and the calculator block are separate sections; the calculator no longer overlaps the intro.
- **FAQs page (`/faqs`):** general Pakistan income tax questions (`generalTaxFaqs` in `lib/faqs.ts`), no rates or amounts. The calculator questions (`singleYearFaqs`, `multiYearFaqs`) stay only on their calculator pages.
- **Performance:** charts load through `app/components/calculator/lazy-charts.tsx` (Recharts is not in the first bundle); the PDF code is warmed only after the first touch/click/key; the Arabic font section uses `content-visibility: auto`; Inter uses `display: optional`.
- **Contrast:** body and secondary text are at least 7:1 on their background (muted text `#3F5048`, orange text `#7D4300`). Check with a computed-contrast scan before lightening a grey.
- **Tax guides** state no percentages, caps or penalty amounts that are not in `lib/tax.ts` or checked against the law or the FBR; they point to the official sources instead.
- **404:** `app/not-found.tsx`, `noindex`, links to the main pages.
- **Claims:** no government affiliation, team history, credentials or contact form.

## Home Page Section Order
Hero + calculator, "On this page" links, Common salaries, Tax slabs, FAQ, Explore calculators, Who we are, Official resources, Quran reflection, Need help, footer.
- **Who we are (`WhoWeAreSection.tsx`):** one white card; list only things the site really does, no credentials or services.
- **Need help (`HelpSection.tsx`):** a `mailto:` button to `site.contactEmail`. No form.
- The warm Ayah card, these two sections and the extra space under the jump links are home only (`.fx-home`).

## Section A & B: Tax on Common Salaries & Income Tax Slabs Sections
- **Placement:** Homepage (`app/page.tsx`) directly below the Hero / SingleYearCalculator and before `FaqSection`.
- **Section A (`CommonSalariesSection.tsx`):** H2 `Tax on common salaries, FY 2026–27` (small line) + `What does your salary look like after tax?`; 4 left-aligned columns (`Monthly gross salary`, `Monthly income tax`, `Monthly take-home`, `Annual income tax`); white section, solid green header, zebra rows, bold green take-home, all four columns fit a phone screen without side scrolling. Server Component.
- **Section B (`TaxSlabsSection.tsx`):** H2 `Income tax slabs in Pakistan`; 2 columns (`Annual taxable income`, `Income tax calculation`); mint section, solid green header, zebra rows; year buttons for the three newest years and an `Earlier years` `<select>` for the rest of `lib/tax.ts` (small client component).
- The two tables stay visibly different from each other while sharing the theme.

## Trust Indicators & Verification Date Management
- **Central Configuration:** All verification and trust dates are strictly maintained in `lib/site.ts`:
  - `site.taxRatesLastUpdated`: Last verified date for tax calculation rules and rates (e.g. `"14 November 2026"`).
  - `site.officialResourcesLastReviewed`: Last reviewed date for official government links and portals (e.g. `"14 November 2026"`).
- **Date Accuracy Rule:** Dates must NEVER be automatically generated (no `Date.now()`, no `new Date()`, no build/deployment time auto-stamps). They must reflect actual human/agent verification activity against official FBR sources.
- **Hero Update Bar (`Hero.tsx`, multi-year page only; the home hero is `HomeHeroIntro.tsx` and shows no date):**
  - Trust block with an orange left border: `"Updated for FY 2026–2027 FBR tax slabs"`, `"Last updated: [site.taxRatesLastUpdated]"`, and the free/private note.
- **Official Resources Badge (`ResourcesSection.tsx`):**
  - Displays `"Last reviewed: [site.officialResourcesLastReviewed]"` under the section heading.

## Official Resources Section Styling
- Light themed section (see "Calculator Pages Design"); white cards. Card text and URLs come from `ResourcesSection.tsx`.

## FAQ Section Architecture & Accessibility
- **Structure:** H2 section heading with semantic H3 headings (`.faq-question-heading`) wrapping each accordion trigger. Styling lives in `app/calculator-theme.css` (one card per question, green border on the open card).
- **Accessibility:** Trigger uses `<button type="button" className="faq-trigger">` with `aria-expanded`, `aria-controls={panelId}`, and unique `id`. Panel uses `role="region"` with `aria-labelledby`. Full keyboard navigation (Tab, Enter, Space) with visible focus ring.
- **Single-expand model:** One question expanded at a time. Clicking an open question closes it; clicking another question expands it while collapsing the previous one.
- **+ / − State indicator:** Right-aligned responsive SVG inside a styled circle badge (`.faq-icon-wrapper`). Vertical bar rotates and scales to 0 when expanded, transitioning smoothly between `+` and `−`.
- **Transitions:** Pure CSS grid transition (`grid-template-rows: 0fr -> 1fr`) with `var(--ease-out)`, avoiding layout shifts, external libraries, and JavaScript height calculations. Fully respects `prefers-reduced-motion: reduce`.

## Multi-Year Calculator Page Content Sections Architecture
- **Placement:** Multi-Year Calculator page (`app/multi-year-calculator/page.tsx`) beneath `Hero` / `MultiYearCalculator`.
- **Flow & Order:**
  1. `<Hero><MultiYearCalculator /></Hero>`
  2. `<CalculationMethodSection />`
  3. `<FaqSection badge="COMMON QUESTIONS" ... />`
  4. `<ResourcesSection tagline="OFFICIAL TAX REFERENCES" ... />`
  5. `<QuranReflection tagline="A REFLECTION" ... />`
- **Section 1: Calculation Method (`CalculationMethodSection.tsx`):**
  - Eyebrow pill: `"CALCULATION METHOD"` with calculator icon.
  - Heading (H2): `"How salary tax is calculated across multiple fiscal years"`.
  - 3 educational cards with step numbers `01`, `02`, `03`:
    - `01`: Split Each Period at 30 June (Pakistan fiscal-year boundary).
    - `02`: Count the Days Worked (actual calendar days and prorated daily rates for mid-month changes).
    - `03`: Calculate Tax for Each Fiscal Year (aggregation of annual taxable income and applying respective year's progressive tax slabs).
- **Section 2: Multi-Year FAQ (`FaqSection.tsx`):**
  - Eyebrow badge: `"COMMON QUESTIONS"`.
  - Heading (H2): `"Frequently Asked Questions About Multi-Year Salary Tax"`.
  - Content: 10 multi-year specific FAQs (`multiYearFaqs` in `lib/faqs.ts`) feeding both accordion UI and `FAQPage` JSON-LD schema.
- **Section 3: Official Resources (`ResourcesSection.tsx`):**
  - Eyebrow: `"OFFICIAL TAX REFERENCES"`.
  - Heading (H2): `"Official Pakistan Tax Resources"`.
  - Lead: `"Access official government resources and FBR publications to verify tax slabs, income tax rules, and relevant tax information."`.
  - Shows the `"Last reviewed: [site.officialResourcesLastReviewed]"` indicator.
- **Section 4: Quranic Ayah (`QuranReflection.tsx`):**
  - Eyebrow pill: `"A REFLECTION"`.
  - Ayah: Surah Al-Ma'idah (5:1) in Arabic (`يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ`).
  - English translation: `"O you who have believed, fulfill all contracts and obligations."`.
  - Citation: `"Surah Al-Ma'idah • 5:1"`. Theme of financial integrity, contracts, and fulfilling civic/employment obligations.

## Quran Reflection Section Architecture
- **Placement:** Homepage (`app/page.tsx`) below `ResourcesSection` and above `HelpSection`.
- **Content:** Surah Ibrahim (14:7) in Arabic (`لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ`) with `dir="rtl"` and `lang="ar"`, English translation ("If you are grateful, I will surely increase you."), and attribution badge (`Surah Ibrahim • 14:7`).
- **Typography & Styling:** home uses `variant="warm"` (card `#FFF8ED`, border `#F0D7B0`, Arabic `#111111` at weight 400, translation `#36443D`; side by side from 860px, stacked below). The multi-year page keeps the dark green card. Arabic uses self-hosted Amiri (`app/fonts/`, OFL licence beside it) through `next/font/local` with `preload: false`, with local Arabic fallbacks; bold, generous line-height for diacritics.

## Section Spacing & Visual Rhythm
- Calculator pages: set by `.fx-section` in `app/calculator-theme.css` (smaller padding from 760px down). Adjacent sections alternate between the soft background and the light green surface.

## Reusable Explore Calculators Section Architecture
- **Placement & Flow:** Embedded inline immediately after `FaqSection` on BOTH existing calculator pages (`app/page.tsx` and `app/multi-year-calculator/page.tsx`). No standalone tools directory page or route exists.
- **Data Configuration:** `lib/tools-directory.ts` provides a typed, scalable schema (`CalculatorTool`, `ToolCategory`).
- **Initial Category:** Exactly 1 category (`SALARY & INCOME`) with SVG wallet icon.
- **Dynamic Count Badge:** Category header renders dynamic count badge (`${count} ${count === 1 ? "Calculator" : "Calculators"}`) displaying `2 Calculators`.
- **Calculators Displayed (2 active tools):**
  1. `Salary Tax Calculator` (Description: `"Calculate your Pakistan salary income tax and take-home pay."`, Destination: `/`).
  2. `Multi-Year Income Tax Calculator` (Description: `"Calculate your salary tax across multiple fiscal years, including salary changes and job transitions."`, Destination: `/multi-year-calculator`).
- **Visual Design:** themed section with a category header (dot, icon, title, count badge) and tool cards in 2 columns on desktop, 1 on mobile.

## Deployment (Cloudflare Workers via OpenNext)
- `pnpm run build` runs `opennextjs-cloudflare build` (which runs a plain `next build` first, see `buildCommand` in `open-next.config.ts`; `pnpm build:next` = plain Next build only). Then `pnpm run deploy` or `npx wrangler deploy` uploads it. The deploy step needs the `.open-next` folder from the build.
- Config: `wrangler.jsonc` (Worker name `taxcaclculator`), `open-next.config.ts`, `public/_headers` (headers for static files; keep in sync with `next.config.ts`).
- `pnpm-workspace.yaml` `allowBuilds` must allow `esbuild` and `workerd`, or pnpm blocks their install scripts.
- Local check: `pnpm preview` (runs the Worker in workerd).
- Worker size: the free plan allows 3 MiB gzip. `@react-pdf` (~4 MB) is kept out of the server bundle with `turbopack.resolveAlias` (`pdf-reports` → real file in the browser, `lib/pdf-reports-server-stub.ts` on the server). Always import the PDF code as `import("pdf-reports")`. Check the size with `npx wrangler deploy --dry-run` ("Total Upload ... gzip").
- Don't re-enable `cacheComponents` / `partialPrefetching` without checking Cloudflare support: pages returned HTTP 500 on Workers.
- No `fs`/file reads at runtime (no file system on Workers). The OG logo is embedded in `lib/og-logo.ts`.

## Offline Mode
- `public/sw.js` (service worker) + `app/components/layout/OfflineSupport.tsx` (registration in production, PDF chunk warm-up, offline notice). Mounted in `app/layout.tsx`.
- Pages are network-first with a saved fallback matched by path (query strings ignored, so shared links work offline). `/_next/static/*` is cache-first. RSC/data requests and other origins are not touched.
- New page → add its path to `PAGES` in `public/sw.js`. Keep `/sw.js` headers in `next.config.ts` (no-cache).
- Never cache calculation results or user input in the service worker.

## Motion (animations)
- One-shot scroll reveal for `.scroll-reveal` elements, triggered by `ScrollObserver.tsx` (`IntersectionObserver`) and styled in `app/globals.css`.
- Strictly no continuous scroll-linked opacity binding or `animation-timeline: view()`: prevents bottom-of-screen content fading. Once an element enters the viewport, it transitions in once and remains fully visible permanently.
- Above-the-fold content is immediately marked revealed on initial render to prevent blank flashes.
- Time-based animations use `backwards` fill (not `both`), so hover `transform`s keep working afterwards.
- Results/insights animate when they mount, not on every keystroke (they update in place). Charts use `animationDuration={450}`.
- Everything sits inside `@media (prefers-reduced-motion: no-preference)`. Users with reduced motion preferences get immediate, still layouts.

## Styling Rules
- Calculator pages: see "Calculator Pages Design". Other pages: follow `design-ref/` (green `#0F6B4C`, forest `#0B3D2E`, amber `#B7791F`; tokens in `app/globals.css`). Logo, OG images, PDF and `theme-color` still use these older colors.
- Breakpoints used: 1000px, 760px, 600px, 540px, 480px, 400px, 360px. No horizontal page scroll at 360px on the calculator pages.
- Inputs are at least 52px high, body text at least 16px, visible focus ring.

## Security Requirements
- Bounds checking for numeric fields (0 to Rs. 1,000,000,000), also when decoding shared links.
- HTTP security headers in `next.config.ts`.
- No external scripts; client-only calculation privacy.
- External links use `target="_blank" rel="noreferrer noopener"`.
- JSON-LD is serialised with `<` escaped (`app/components/seo/JsonLd.tsx`).

## SEO
- All SEO text/settings: `lib/site.ts` and `lib/faqs.ts` (the body text of the information pages is in their `page.tsx`). Builders: `lib/seo.ts`. Guide: `SEO.md`.
- Per page: title, description, canonical, Open Graph/Twitter, JSON-LD (WebPage, WebApplication, FAQPage, BreadcrumbList). Site-wide: Organization + WebSite, robots, sitemap, manifest, icons.
- One H1 per page (Hero), H2 for sections, H3 for cards/FAQ items.

## Numeric Input Formatting Rules
- All amount inputs use live thousands separators via `lib/format.ts` (`MoneyInput` in `calculator/ui.tsx`).
- Values are cleaned to numbers before calculation; calculations never receive formatted strings.
- Cursor position is preserved while typing. Empty input stays empty (never becomes 0). Reset clears all fields.

## Verification Commands
- Type check: `node node_modules/typescript/bin/tsc --noEmit` (or `pnpm typecheck`)
- Lint: `pnpm lint`
- Tests: `pnpm test`
- Build: `pnpm run build` (OpenNext/Cloudflare) or `pnpm build:next` (plain Next build)
- Dev server: `node node_modules/next/dist/bin/next dev`
