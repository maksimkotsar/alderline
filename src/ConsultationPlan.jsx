import "./consultation-plan.css";
import { assetUrl } from "./assetUrl.js";
import { localize } from "./locale.js";

const topics = [
  {
    icon: "options",
    title: localize(<>Discover your <br />treatment options</>, "Варианты лечения"),
    description: localize(<>Understand whether All-on-4, All-on-6 <br />or another dental treatment may be <br />appropriate for you.</>, "Узнайте, подойдут ли вам All-on-4, All-on-6 или другой способ восстановить зубы."),
  },
  {
    icon: "clinical",
    title: localize(<>Understand your <br />clinical situation</>, "Состояние зубов и костной ткани"),
    description: localize("Discuss your oral health, available bone and any additional procedures you may need.", "Обсудите состояние полости рта, объём костной ткани и возможные дополнительные процедуры."),
  },
  {
    icon: "timeline",
    title: localize(<>See your treatment <br />timeline</>, "Этапы и сроки лечения"),
    description: localize(<>Learn what happens on surgery day, <br />during recovery and when your final <br />teeth can be placed.</>, "Узнайте, как проходит операция, чего ждать в период восстановления и когда можно установить постоянный протез."),
  },
  {
    icon: "cost",
    title: localize(<>Get a clear <br />cost breakdown</>, "Подробная смета"),
    description: localize(<>Understand the estimated cost of implants, <br />surgery, temporary teeth, final restorations <br />and additional procedures.</>, "Уточните примерную стоимость имплантов, операции, временных и постоянных протезов и дополнительных процедур."),
  },
  {
    icon: "payment",
    title: localize(<>Explore payment <br />options</>, "Условия оплаты"),
    description: localize("Discuss available payment arrangements and the overall financial commitment before starting treatment.", "Обсудите доступные способы оплаты и общую сумму расходов до начала лечения."),
  },
  {
    icon: "questions",
    title: localize(<>Ask every question <br />you have</>, "Ответы на ваши вопросы"),
    description: localize("Get answers about discomfort, recovery, appearance, maintenance and potential treatment risks.", "Спросите о дискомфорте, восстановлении, внешнем виде зубов, уходе и возможных рисках."),
  },
];

export function ConsultationPlan({ onConsultation }) {
  return (
    <section className="consultation-plan" id="consultation-plan" aria-labelledby="consultation-plan-title">
      <div className="planning-layout">
        <div className="planning-intro">
          <p className="planning-eyebrow">{localize("Consultation & Planning", "Консультация и планирование")}</p>
          <h2 id="consultation-plan-title" className="planning-title">
            {localize(<>Get a Written <br />Full-Arch Plan</>, "Письменный план лечения")} <em>{localize(<>Before You <br />Decide</>, "до принятия решения")}</em>
          </h2>
          <p className="planning-description">
            {localize(<>You don't need to make a major treatment <br />
            decision without understanding what you're <br />
            paying for, how the procedure works and what <br />
            results you can reasonably expect. Start with a <br />
            personalized dental implant consultation.</>, "Начните с индивидуальной консультации по имплантации. Вы узнаете, из чего складывается стоимость, как проходит лечение и каких результатов можно ожидать.")}
          </p>
          <button type="button" className="pill planning-cta" onClick={onConsultation}>
            {localize("Get My Treatment Plan", "Получить план лечения")}
            <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
          </button>
          <p className="planning-note">{localize(<>Understand your options first. Decide about <br />treatment second.</>, "Вы сможете спокойно оценить варианты и принять решение.")}</p>
          <img
            className="planning-photo"
            src={assetUrl("planning-consultation.webp")}
            alt={localize("A dentist explaining an implant treatment plan on a monitor", "Стоматолог показывает на мониторе план имплантации")}
            width="501"
            height="378"
            loading="lazy"
          />
        </div>

        <ul className="planning-topics" aria-label={localize("What to discuss at your consultation", "Что можно обсудить на консультации")}>
          {topics.map(({ icon, title, description }) => (
            <li className="planning-topic" key={icon}>
              <img src={assetUrl(`planning-icon-${icon}.png`)} alt="" loading="lazy" />
              <div className="planning-topic-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="planning-watermark" aria-hidden="true" />
    </section>
  );
}
