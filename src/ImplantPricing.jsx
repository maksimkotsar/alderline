import "./implant-pricing.css";
import { assetUrl } from "./assetUrl.js";

const packages = [
  {
    id: "single-arch",
    title: "Single Arch Restoration",
    price: "$25,000–$35,000",
    scope: "Upper or lower arch",
    width: 138,
    height: 87,
    items: [
      "4–6 dental implants",
      "One fixed full-arch bridge",
      "Surgical treatment planning",
      "Implant placement",
      "Temporary restoration",
      "Final restoration",
      "Follow-up care",
    ],
  },
  {
    id: "both-arches",
    title: "Full-Mouth Restoration",
    price: "$50,000–$70,000",
    scope: "Upper and lower arches",
    width: 140,
    height: 104,
    items: [
      "Typically 8–12 dental implants",
      "Two fixed full-arch bridges",
      "Comprehensive treatment planning",
      "Implant placement for both arches",
      "Temporary restorations",
      "Final restorations",
      "Follow-up care",
    ],
  },
];

const estimateGroups = [
  [<>Dental implants and <br />surgical placement</>, <>Diagnostic imaging and <br />treatment planning</>, "Tooth extractions"],
  ["Bone grafting, if required", "Anesthesia and sedation", "Fixed temporary teeth"],
  ["Final restoration materials", "Follow-up appointments", "Long-term maintenance"],
];

function EstimateCard({ option, onConsultation }) {
  const { id, title, price, scope, width, height, items } = option;

  return (
    <article className="quote-package" aria-labelledby={`quote-${id}-title`}>
      <div className="quote-package-head">
        <h3 id={`quote-${id}-title`}>{title}</h3>
        <p className="quote-price">{price}</p>
        <p className="quote-package-scope">{scope}</p>
        <img className="quote-package-picture" src={assetUrl(`quote-${id}.webp`)} alt="" width={width} height={height} loading="lazy" />
      </div>
      <ul className="quote-package-items">
        {items.map((item) => (
          <li key={item}><img src={assetUrl("quote-circle-check.png")} alt="" width="28" height="28" />{item}</li>
        ))}
      </ul>
      <button className="pill quote-estimate-cta" type="button" onClick={onConsultation}>
        Get My Written Estimate
        <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
      </button>
    </article>
  );
}

export function ImplantPricing({ onConsultation }) {
  return (
    <section className="implant-pricing" id="implant-pricing" aria-labelledby="implant-pricing-title">
      <header className="pricing-intro">
        <h2 className="pricing-heading" id="implant-pricing-title">Know What Your Full-Arch Quote Covers</h2>
        <p>Understand the investment before you commit. Explore published U.S. pricing benchmarks <br />for comprehensive full-arch dental implant treatment.</p>
      </header>

      <div className="quote-packages">
        {packages.map((option) => <EstimateCard key={option.id} option={option} onConsultation={onConsultation} />)}
      </div>
      <p className="quote-benchmark">
        These figures represent <a href="https://www.drantipov.com/for-patients/insights/full-fixed-arch-implant-cost">published U.S. treatment pricing benchmarks</a>. Your individual quote and included services depend on your clinical needs.
      </p>

      <section className="quote-coverage" aria-labelledby="quote-coverage-title">
        <h3 className="pricing-heading" id="quote-coverage-title">No Guessing About Treatment Costs</h3>
        <p>Your personalized estimate should clearly address:</p>
        <div className="quote-coverage-grid">
          {estimateGroups.map((items) => (
            <ul key={items[2]} className="quote-coverage-list">
              {items.map((item, index) => (
                <li key={index}><img src={assetUrl("quote-square-check.png")} alt="" width="38" height="38" /><span>{item}</span></li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="quote-financing" aria-labelledby="quote-financing-title">
        <div className="quote-financing-copy">
          <h3 className="pricing-heading" id="quote-financing-title">Explore Flexible <br />Payment Options</h3>
          <p>Dental implant treatment is a significant investment. Financing <br />may help spread the cost over time, depending on lender <br />availability, eligibility and approval.</p>
          <p>Discuss payment options, interest rates, repayment periods <br />and total costs during your consultation.</p>
          <button className="pill quote-financing-cta" type="button" onClick={onConsultation}>
            Explore My Payment Options
            <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
          </button>
        </div>
        <img className="quote-financing-image" src={assetUrl("quote-financing.webp")} alt="" width="474" height="321" loading="lazy" />
      </section>
    </section>
  );
}
