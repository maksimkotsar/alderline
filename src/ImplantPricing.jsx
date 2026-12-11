import "./implant-pricing.css";
import { assetUrl } from "./assetUrl.js";
import { localize } from "./locale.js";

const packages = [
  {
    id: "single-arch",
    title: localize("Single Arch Restoration", "Восстановление одной челюсти"),
    price: localize("$25,000–$35,000", "25 000–35 000 $"),
    scope: localize("Upper or lower arch", "Верхняя или нижняя челюсть"),
    width: 138,
    height: 87,
    items: [
      localize("4–6 dental implants", "4–6 зубных имплантов"),
      localize("One fixed full-arch bridge", "Один несъёмный мост на всю челюсть"),
      localize("Surgical treatment planning", "Планирование операции"),
      localize("Implant placement", "Установка имплантов"),
      localize("Temporary restoration", "Временный протез"),
      localize("Final restoration", "Постоянный протез"),
      localize("Follow-up care", "Контрольные приёмы"),
    ],
  },
  {
    id: "both-arches",
    title: localize("Full-Mouth Restoration", "Восстановление обеих челюстей"),
    price: localize("$50,000–$70,000", "50 000–70 000 $"),
    scope: localize("Upper and lower arches", "Верхняя и нижняя челюсти"),
    width: 140,
    height: 104,
    items: [
      localize("Typically 8–12 dental implants", "Обычно 8–12 зубных имплантов"),
      localize("Two fixed full-arch bridges", "Два несъёмных моста"),
      localize("Comprehensive treatment planning", "Комплексное планирование лечения"),
      localize("Implant placement for both arches", "Установка имплантов на обеих челюстях"),
      localize("Temporary restorations", "Временные протезы"),
      localize("Final restorations", "Постоянные протезы"),
      localize("Follow-up care", "Контрольные приёмы"),
    ],
  },
];

const estimateGroups = [
  [
    localize(<>Dental implants and <br />surgical placement</>, "Импланты и их установка"),
    localize(<>Diagnostic imaging and <br />treatment planning</>, "Диагностика и план лечения"),
    localize("Tooth extractions", "Удаление зубов"),
  ],
  [
    localize("Bone grafting, if required", "Костная пластика по показаниям"),
    localize("Anesthesia and sedation", "Анестезия и седация"),
    localize("Fixed temporary teeth", "Несъёмные временные зубы"),
  ],
  [
    localize("Final restoration materials", "Материалы постоянного протеза"),
    localize("Follow-up appointments", "Контрольные приёмы"),
    localize("Long-term maintenance", "Дальнейший уход"),
  ],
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
        {localize("Get My Written Estimate", "Получить смету")}
        <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
      </button>
    </article>
  );
}

export function ImplantPricing({ onConsultation }) {
  return (
    <section className="implant-pricing" id="implant-pricing" aria-labelledby="implant-pricing-title">
      <header className="pricing-intro">
        <h2 className="pricing-heading" id="implant-pricing-title">{localize("Know What Your Full-Arch Quote Covers", "Что входит в стоимость восстановления зубов")}</h2>
        <p>{localize(<>Understand the investment before you commit. Explore published U.S. pricing benchmarks <br />for comprehensive full-arch dental implant treatment.</>, "Узнайте примерную стоимость комплексного восстановления зубов на имплантах в США до принятия решения.")}</p>
      </header>

      <div className="quote-packages">
        {packages.map((option) => <EstimateCard key={option.id} option={option} onConsultation={onConsultation} />)}
      </div>
      <p className="quote-benchmark">
        {localize("These figures represent", "Диапазоны приведены по данным")} <a href="https://www.drantipov.com/for-patients/insights/full-fixed-arch-implant-cost">{localize("published U.S. treatment pricing benchmarks", "опубликованного обзора стоимости лечения в США")}</a>. {localize("Your individual quote and included services depend on your clinical needs.", "Итоговая смета и список процедур зависят от вашей клинической ситуации.")}
      </p>

      <section className="quote-coverage" aria-labelledby="quote-coverage-title">
        <h3 className="pricing-heading" id="quote-coverage-title">{localize("No Guessing About Treatment Costs", "Из чего складывается смета")}</h3>
        <p>{localize("Your personalized estimate should clearly address:", "Уточните, какие из этих позиций включены в вашу смету.")}</p>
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
          <h3 className="pricing-heading" id="quote-financing-title">{localize(<>Explore Flexible <br />Payment Options</>, "Варианты оплаты лечения")}</h3>
          <p>{localize(<>Dental implant treatment is a significant investment. Financing <br />may help spread the cost over time, depending on lender <br />availability, eligibility and approval.</>, "Имплантация требует значительных расходов. Если кредитор одобрит заявку, стоимость лечения можно распределить на несколько платежей.")}</p>
          <p>{localize(<>Discuss payment options, interest rates, repayment periods <br />and total costs during your consultation.</>, "На консультации можно обсудить способы оплаты, процентные ставки, сроки погашения и полную стоимость.")}</p>
          <button className="pill quote-financing-cta" type="button" onClick={onConsultation}>
            {localize("Explore My Payment Options", "Узнать об условиях оплаты")}
            <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
          </button>
        </div>
        <img className="quote-financing-image" src={assetUrl("quote-financing.webp")} alt="" width="474" height="321" loading="lazy" />
      </section>
    </section>
  );
}
