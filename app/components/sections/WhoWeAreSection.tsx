import SectionHeader from "./SectionHeader";

/** Each point describes something the calculators already do. */
const points = [
  "Understand your salary income tax.",
  "Explore Pakistan income tax slabs.",
  "Estimate your take-home salary.",
  "Compare tax calculations across financial years.",
];

/** Short introduction on the home page, between the calculator directory and the official resources. */
export default function WhoWeAreSection() {
  return (
    <section className="fx-section" id="who-we-are" aria-labelledby="who-we-are-title">
      <div className="fx-wrap scroll-reveal">
        <div className="who-card">
          <div className="who-intro">
            <SectionHeader
              eyebrow="WHO WE ARE"
              title="Making Pakistan Income Tax Easier to Understand"
              titleId="who-we-are-title"
              lead="FindTaxCalculator is a free online tool for salaried people in Pakistan. Enter your salary to estimate your income tax and take-home pay, and see the tax slabs behind the figures."
            />
            <a className="who-cta" href="#calculator">
              Calculate your tax
            </a>
          </div>
          <ul className="who-points">
            {points.map((point) => (
              <li key={point}>
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="11" cy="11" r="9.5" />
                  <path d="M6.8 11.3l2.8 2.8 5.6-5.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
