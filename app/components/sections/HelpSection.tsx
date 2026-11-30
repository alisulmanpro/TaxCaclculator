import { site } from "@/lib/site";

/** Last block of the home page: write to us by email. No form, nothing is collected here. */
export default function HelpSection() {
  return (
    <section className="help-section" aria-labelledby="help-title">
      <div className="fx-wrap">
        <div className="help-card scroll-reveal">
          <p className="help-eyebrow">NEED HELP?</p>
          <h2 id="help-title">Have a Question or Found an Issue?</h2>
          <p className="help-text">
            Need help with the calculator, spotted a result that looks wrong, or have a suggestion? Send us
            your feedback. We would be happy to hear from you.
          </p>
          <a className="help-button" href={`mailto:${site.contactEmail}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="M4 7.5l8 6 8-6" />
            </svg>
            Contact Us
          </a>
          <p className="help-note">
            Opens your email app. You can also write to <span>{site.contactEmail}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
