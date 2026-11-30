import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import { Icon, type IconName } from "@/app/components/info/icons";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import { Callout, ContactCta, ExternalLink } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages, site } from "@/lib/site";

/*
 * Every statement here describes what the code does today. Update the text, and `pageDates.privacy`
 * in lib/site.ts, BEFORE adding analytics, ads, cookies, a form, an account or anything else that
 * stores or sends visitor data.
 */

export const metadata: Metadata = pageMetadata("privacy");

const email = <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>;

const sections: DocSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    icon: "info",
    body: (
      <>
        <p>
          This Privacy Policy explains what happens to information when you use FindTaxCalculator.com (“the
          website”), including its salary tax calculators and information pages. “We” and “us” mean the people who
          run the website.
        </p>
        <p>
          You can use the calculators without an account, a name, a CNIC number or an email address. If you have a
          question about this policy, write to {email}.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    icon: "database",
    body: (
      <>
        <p>Four kinds of information are involved when you use the website, and each is handled differently.</p>
        <dl className="ft-rows">
          <div>
            <dt>Calculator inputs</dt>
            <dd>
              The salary figures, dates and tax year you enter. They are processed in your browser. See{" "}
              <a href="#calculator-inputs">Calculator Inputs and Financial Information</a>.
            </dd>
          </div>
          <div>
            <dt>Technical request data</dt>
            <dd>
              Like other websites, ours receives information each time your browser asks for a page or file: your IP
              address, browser and device details, the address requested, the time, and sometimes the page you came
              from.
            </dd>
          </div>
          <div>
            <dt>Messages you send</dt>
            <dd>
              If you email us, we receive your email address, your name if you include it, your message and any
              attachments.
            </dd>
          </div>
          <div>
            <dt>Analytics and advertising data</dt>
            <dd>
              The website’s code does not currently include an analytics tool or any advertising. See sections{" "}
              <a href="#analytics">6</a> and <a href="#advertising">7</a>.
            </dd>
          </div>
        </dl>
        <p>
          We do not ask for payment details, identity documents or passwords, and the website has no newsletter or
          sign-up form.
        </p>
      </>
    ),
  },
  {
    id: "calculator-inputs",
    title: "Calculator Inputs and Financial Information",
    icon: "calculator",
    body: (
      <>
        <p>
          The calculators use the fiscal year, monthly salary, bonus, deductions, tax already withheld, comparison
          year and, in the multi-year calculator, the start and end dates of each salary period. The tax is worked
          out by code running in your own browser.
        </p>
        <p>
          Typing a figure does not send it to us, and the website does not save your entries in a database, in
          cookies or in your browser’s local storage. A PDF report is also created in your browser and stays on your
          device unless you share it.
        </p>
        <Callout title="Share links carry your figures" tone="warm" icon="share">
          <p>
            “Copy shareable link” builds a web address that contains the figures on your screen, so that the same
            result can be reopened. The PDF report includes this link too.
          </p>
          <ul>
            <li>
              When anyone opens such a link, their browser sends that address, with the figures in it, to our web
              server. It may be recorded in the hosting logs described below.
            </li>
            <li>
              The address may be saved in browser history, chat apps or email. While it is in your address bar, your
              browser may also include it in further requests to our website.
            </li>
            <li>
              If copying fails, the website puts the link in your address bar so that you can copy it yourself.
              “Reset” removes the figures from the address bar.
            </li>
          </ul>
          <p>Share a link or PDF only with people you are happy to show those figures to.</p>
        </Callout>
        <p>
          The QR codes on our <Link href="/sitemap">Sitemap</Link> page contain page addresses only, not calculator
          figures.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How We Use Information",
    icon: "sliders",
    body: (
      <>
        <p>We use the limited information described above to:</p>
        <ul>
          <li>deliver the pages and files you ask for;</li>
          <li>keep the website working and secure, and find and fix errors;</li>
          <li>understand overall traffic, such as the number of requests the website receives;</li>
          <li>read and answer the messages you send us; and</li>
          <li>meet legal obligations that apply to us.</li>
        </ul>
        <p>We do not sell personal information, and we do not use calculator figures to build a profile of you.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and Similar Technologies",
    icon: "cookie",
    body: (
      <>
        <p>
          The website’s own code does not set cookies and does not use your browser’s local storage or session
          storage. Our hosting and security provider, Cloudflare, may set a cookie that is strictly necessary to
          protect the website, for example when one of its bot-protection features is active.
        </p>
        <h3 id="offline-copies">Offline copies on your device</h3>
        <p>
          So that the calculators can work without an internet connection, your browser saves copies of the
          website’s pages, scripts, styles, fonts and images on your device. This is done by a “service worker”.
          Calculation results and the figures you type are not saved in these copies.
        </p>
        <p>
          You can remove cookies and saved copies at any time by clearing the site data for findtaxcalculator.com in
          your browser settings. The calculators do not need cookies to work.
        </p>
      </>
    ),
  },
  {
    id: "analytics",
    title: "Google Analytics and Website Analytics",
    icon: "chart",
    body: (
      <>
        <p>
          The website’s code does not currently include Google Analytics or any other analytics or tracking script.
          Our hosting provider keeps request logs and traffic statistics, which we can view to operate the website
          and investigate problems.
        </p>
        <p>
          If we add an analytics service, we will update this section to name it, say what it collects and explain
          your choices.
        </p>
      </>
    ),
  },
  {
    id: "advertising",
    title: "Google AdSense and Advertising",
    icon: "megaphone",
    body: (
      <>
        <p>
          <strong>The website does not currently show advertisements</strong> and its code does not load Google
          AdSense or another advertising network.
        </p>
        <p>
          We may add advertising, including Google AdSense, to help pay for the website. The points below describe
          how that kind of advertising works and will apply if we introduce it:
        </p>
        <ul>
          <li>
            Third-party vendors, including Google, use cookies to show ads based on your earlier visits to this
            website or other websites.
          </li>
          <li>
            Google’s advertising cookies allow Google and its partners to show you ads based on your visits to this
            website and other sites on the internet.
          </li>
          <li>
            <em>Personalised</em> ads use information about your activity. <em>Non-personalised</em> ads are chosen
            from things such as the page you are viewing and your general location, and may still use cookies or
            similar technology, for example to measure ads and prevent fraud.
          </li>
          <li>
            You can turn off personalised advertising from Google in{" "}
            <ExternalLink href="https://www.google.com/settings/ads">Google’s ad settings</ExternalLink>. Some other
            vendors’ cookies for personalised advertising can be refused at{" "}
            <ExternalLink href="https://www.aboutads.info/choices/">aboutads.info</ExternalLink>.
          </li>
        </ul>
        <p>
          Read{" "}
          <ExternalLink href="https://policies.google.com/technologies/partner-sites">
            how Google uses information from sites that use its services
          </ExternalLink>{" "}
          and{" "}
          <ExternalLink href="https://policies.google.com/technologies/ads">
            Google’s information about advertising
          </ExternalLink>
          .
        </p>
        <Callout title="Consent" icon="check">
          <p>
            Google requires websites that show personalised ads to visitors in the European Economic Area, the United
            Kingdom and Switzerland to collect their consent through a consent management platform certified by
            Google. The website has no consent tool at present because it shows no ads.
          </p>
        </Callout>
        <p>Before we show ads, we will update this policy with the providers used and the choices available.</p>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-Party Services and External Links",
    icon: "external",
    body: (
      <>
        <p>
          Cloudflare hosts and delivers the website, so it processes technical request data for us. You can read{" "}
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s Privacy Policy</ExternalLink>.
          If you email us, the email services used to send and receive the message also process it. The website’s
          fonts and scripts are served from our own domain.
        </p>
        <p>
          We link to other websites, such as the Federal Board of Revenue (FBR), the FBR IRIS portal and Pakistan
          Code. When you follow a link, that website’s own privacy practices apply. We do not control them.
        </p>
      </>
    ),
  },
  {
    id: "storage-and-security",
    title: "Data Storage and Security",
    icon: "shield",
    body: (
      <>
        <p>
          The website has no user accounts and no database of calculator entries. It is served over an encrypted
          (HTTPS) connection and sends browser security headers that, among other things, stop other sites from
          showing it inside a frame and limit what is passed on when you follow a link to another site.
        </p>
        <p>
          No website or internet transmission can be guaranteed completely secure. Please do not email identity
          numbers, bank details, passwords or full tax records.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "Data Retention",
    icon: "clock",
    body: (
      <dl className="ft-rows">
        <div>
          <dt>Calculator entries</dt>
          <dd>Not kept by us. They are cleared from the page when you leave or reload it, unless they are in a link.</dd>
        </div>
        <div>
          <dt>Share links and PDFs</dt>
          <dd>Remain wherever you or the recipient save them, including browser history.</dd>
        </div>
        <div>
          <dt>Hosting logs</dt>
          <dd>
            Kept for a short period by Cloudflare’s logging service. Its{" "}
            <ExternalLink href="https://developers.cloudflare.com/workers/observability/logs/workers-logs/">
              documentation for these logs
            </ExternalLink>{" "}
            gives a maximum of seven days. Cloudflare may keep other service data as described in its own policy.
          </dd>
        </div>
        <div>
          <dt>Emails</dt>
          <dd>Kept as long as needed to deal with your message and keep a record of it. You can ask us to delete them.</dd>
        </div>
        <div>
          <dt>Offline copies</dt>
          <dd>Stay on your device until your browser replaces or removes them, or you clear the site data.</dd>
        </div>
      </dl>
    ),
  },
  {
    id: "sharing-and-disclosure",
    title: "Sharing and Disclosure of Information",
    icon: "share",
    body: (
      <>
        <p>We do not sell or rent personal information. Information may be disclosed:</p>
        <ul>
          <li>to service providers that run the website or our email, for that purpose;</li>
          <li>when the law, a court or a competent authority requires it; or</li>
          <li>when it is needed to protect the website, its visitors or legal rights, for example against abuse.</li>
        </ul>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children’s Privacy",
    icon: "user",
    body: (
      <p>
        The website is a general tool about salary income tax and is not aimed at children. We do not knowingly ask
        children for personal information. If you believe a child has emailed us personal information, contact us and
        we will delete it.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your Privacy Rights, Cookie and Advertising Choices",
    icon: "sliders",
    body: (
      <>
        <p>You are in control of most of the information involved:</p>
        <ul>
          <li>Use the calculators without creating or opening a share link.</li>
          <li>Press “Reset” to clear the calculator, then clear your browser history if you opened a share link.</li>
          <li>Clear or block cookies and site data in your browser.</li>
          <li>
            Manage Google ad personalisation in{" "}
            <ExternalLink href="https://www.google.com/settings/ads">Google’s ad settings</ExternalLink>. This applies
            to Google ads on other websites today, and would apply here if we show them.
          </li>
          <li>Ask us what we hold about you, such as your emails, and ask us to correct or delete it.</li>
        </ul>
        <p>
          Depending on where you live, the law may give you further rights. To make a request, email {email}. We may
          need to confirm that a request comes from you, and we usually cannot tell which hosting log entries belong
          to a particular person.
        </p>
      </>
    ),
  },
  {
    id: "international-processing",
    title: "International Data Processing",
    icon: "globe",
    body: (
      <p>
        Our providers operate internationally, so information may be processed outside Pakistan or outside your own
        country. Cloudflare runs a global network and states that it primarily stores information in the United States
        and the European Economic Area. Its{" "}
        <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Privacy Policy</ExternalLink> explains the
        safeguards it relies on for international transfers.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Privacy Policy",
    icon: "refresh",
    body: (
      <p>
        We may update this policy when the website, its providers or legal requirements change. The new version will
        appear on this page with a new “Last Updated” date. Please check it from time to time.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact Information",
    icon: "mail",
    body: (
      <>
        <p>For privacy questions or requests, contact FindTaxCalculator at {email}.</p>
        <p>
          Our <Link href="/terms-of-use">Terms of Use</Link> explain the rules for using the website.
        </p>
      </>
    ),
  },
];

const summary = [
  ["Where tax is calculated", "In your browser"],
  ["Account or sign-up", "Not needed"],
  ["Analytics or ad scripts", "None in the site’s code"],
  ["Share links", "Contain your figures"],
];

const highlights: { icon: IconName; title: string; text: string; href: string; link: string }[] = [
  {
    icon: "calculator",
    title: "Calculator Data",
    text: "Your figures are processed in your browser. Typing them does not send them to us. Share links are the exception.",
    href: "#calculator-inputs",
    link: "How inputs are handled",
  },
  {
    icon: "shield",
    title: "Privacy and Security",
    text: "No account is needed and we keep no database of calculator entries. Our host records technical request data.",
    href: "#storage-and-security",
    link: "Storage and security",
  },
  {
    icon: "cookie",
    title: "Cookies and Analytics",
    text: "Our code sets no cookies and loads no analytics script. Pages are saved on your device for offline use.",
    href: "#cookies",
    link: "Cookies and offline copies",
  },
  {
    icon: "megaphone",
    title: "Advertising Transparency",
    text: "No ads are shown today. If we add advertising such as Google AdSense, this policy will be updated first.",
    href: "#advertising",
    link: "About advertising",
  },
];

export default function PrivacyPolicyPage() {
  const page = pages.privacy;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("privacy", "Home")} />
      <PageHero
        eyebrow="Privacy & data protection"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.privacy, label: longDate(pageDates.privacy) }}
        aside={
          <div className="ft-summary">
            <dl>
              {summary.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p>A short summary. The full policy below applies.</p>
          </div>
        }
      />

      <section className="ft-band" data-tone="soft" aria-labelledby="at-a-glance">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="at-a-glance">Privacy at a glance</h2>
          </div>
          <ul className="ft-highlights">
            {highlights.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 id={`glance-${item.href.slice(1)}`}>{item.title}</h3>
                <p>{item.text}</p>
                <a href={item.href}>{item.link}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LegalDocument sections={sections} label="Privacy Policy" />

      <ContactCta
        title="Questions About Your Privacy?"
        text="If you have questions about how FindTaxCalculator handles information, contact us."
      />
    </main>
  );
}
