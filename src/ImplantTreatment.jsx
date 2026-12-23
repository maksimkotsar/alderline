import "./implant-treatment.css";
import { assetUrl } from "./assetUrl.js";
import { localize } from "./locale.js";

const benefits = [
  {
    icon: "stability",
    title: localize(<>Eat with greater <br />stability</>, "Жевать удобнее"),
    description: localize("After healing, implant-supported teeth can provide a more stable bite than conventional removable dentures.", "После заживления протез на имплантах может быть устойчивее при жевании, чем обычный съёмный протез."),
  },
  {
    icon: "confidence",
    title: localize(<>Smile with greater <br />confidence</>, "Улыбаться увереннее"),
    description: localize(<>Custom-designed <br />restorations take your <br />facial features, tooth shape, <br />size and color into account.</>, "Протез изготавливают индивидуально с учётом черт лица, формы, размера и оттенка зубов."),
  },
  {
    icon: "fixed-bridge",
    title: localize(<>Leave removable <br />dentures behind</>, "Несъёмный протез вместо съёмного"),
    description: localize(<>No daily removal, soaking <br />or denture adhesive. Your <br />fixed bridge remains <br />securely attached to <br />your implants.</>, "Мост фиксируется на имплантах. Его не нужно каждый день снимать, замачивать или закреплять клеем."),
  },
  {
    icon: "same-day",
    title: localize(<>Temporary teeth <br />in a single day</>, "Временные зубы за один день"),
    description: localize(<>Eligible patients can <br />receive fixed temporary <br />teeth on the day of <br />implant surgery.</>, "При наличии показаний временный несъёмный протез можно установить в день операции."),
  },
  {
    icon: "long-term",
    title: localize(<>A long-term tooth <br />replacement solution</>, "Восстановление зубов на долгий срок"),
    description: localize("Dental implants are designed for long-term function with proper oral hygiene and regular professional maintenance.", "Импланты рассчитаны на длительное использование при тщательной гигиене и регулярном профессиональном уходе."),
  },
  {
    icon: "treatment-expectations",
    title: localize(<>Know what <br />to expect</>, "Понятный план заранее"),
    description: localize(<>Understand your treatment <br />stages, estimated costs <br />and recovery requirements <br />before moving forward.</>, "До начала лечения вы узнаете его этапы, примерную стоимость и условия восстановления."),
  },
];

const steps = [
  {
    image: "imaging",
    width: 158,
    height: 91,
    title: localize("Consultation & Imaging", "Консультация и диагностика"),
    description: localize(<>A dental examination and diagnostic <br />imaging help evaluate your oral health, <br />bone structure and treatment options.</>, "Осмотр и снимки помогают оценить состояние полости рта и костной ткани и определить варианты лечения."),
  },
  {
    image: "planning",
    width: 157,
    height: 89,
    title: localize("Personalized Treatment Plan", "Ваш план лечения"),
    description: localize(<>Review your recommended procedures, <br />treatment timeline and estimated cost.</>, "Обсудите рекомендованные процедуры, сроки лечения и предварительную смету."),
  },
  {
    image: "placement",
    width: 157,
    height: 86,
    title: localize("Implant Placement", "Установка имплантов"),
    description: localize(<>Typically, 4–6 dental implants are <br />strategically placed in each arch being treated.</>, "Обычно на каждую восстанавливаемую челюсть устанавливают 4–6 имплантов. Их расположение врач определяет заранее."),
  },
  {
    image: "temporary",
    width: 157,
    height: 79,
    title: localize("Temporary Teeth", "Временные зубы"),
    description: localize(<>Fixed temporary teeth may be attached <br />on surgery day when clinically appropriate.</>, "Если позволяет клиническая ситуация, временный несъёмный протез устанавливают в день операции."),
  },
  {
    image: "healing",
    width: 157,
    height: 87,
    title: localize("Healing & Recovery", "Заживление и восстановление"),
    description: localize(<>Over the following months, your implants <br />integrate with the jawbone. Follow-up <br />appointments help monitor your progress.</>, "В течение следующих месяцев импланты срастаются с костью. На контрольных приёмах врач оценивает заживление."),
  },
  {
    image: "restoration",
    width: 157,
    height: 91,
    title: localize("Final Restoration", "Постоянный протез"),
    description: localize(<>Once healing is complete, your final <br />custom-designed teeth are attached to <br />the implants.</>, "После заживления на имплантах закрепляют постоянный протез, изготовленный специально для вас."),
  },
];

export function ImplantTreatment({ onConsultation }) {
  return (
    <section className="implant-treatment" id="implant-treatment" aria-labelledby="implant-treatment-title">
      <div className="treatment-overview">
        <div className="treatment-intro">
          <h2 className="treatment-heading" id="implant-treatment-title">
            {localize(<>A Complete Smile <br />Supported&nbsp;by</>, "Полный зубной ряд на")} <em>{localize("4–6 Implants", "4–6 имплантах")}</em>
          </h2>
          <p>{localize("Full-arch dental implants replace an entire upper or lower set of teeth using strategically positioned implants that support a fixed, custom-designed bridge.", "Весь верхний или нижний зубной ряд можно восстановить с помощью индивидуального несъёмного моста. Мост опирается на импланты, расположение которых врач определяет по результатам диагностики.")}</p>
          <p>{localize("Unlike traditional dentures, your new teeth are attached to the implants rather than resting loosely on your gums.", "Новые зубы закрепляются на имплантах и остаются на месте во время еды и разговора.")}</p>
          <img className="treatment-bridge" src={assetUrl("full-arch-bridge.webp")} alt={localize("A full-arch bridge above four implants in a jaw model", "Несъёмный мост на четырёх имплантах на модели челюсти")} width="501" height="315" loading="lazy" />
        </div>

        <ul className="treatment-benefits" aria-label={localize("Benefits of full-arch implants", "Преимущества восстановления зубов на имплантах")}>
          {benefits.map(({ icon, title, description }) => (
            <li className="treatment-benefit" key={icon}>
              <img src={assetUrl(`benefit-${icon}.png`)} alt="" loading="lazy" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <section className="treatment-process" aria-labelledby="treatment-process-title">
        <h2 className="treatment-heading" id="treatment-process-title">
          {localize(<>Your New Smile <br />in</>, "Новая улыбка за")} <em>{localize("6\u00A0Steps", "6\u00A0шагов")}</em>
        </h2>
        <img className="treatment-crown" src={assetUrl("implant-crown.webp")} alt={localize("A porcelain crown on a dental implant", "Керамическая коронка на зубном импланте")} width="439" height="391" loading="lazy" />

        <ol className="treatment-steps" role="list">
          {steps.map(({ image, width, height, title, description }, index) => (
            <li className="treatment-step" key={image}>
              <span className="treatment-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <img src={assetUrl(`treatment-${image}.webp`)} alt="" width={width} height={height} loading="lazy" />
            </li>
          ))}
        </ol>

        <button className="pill treatment-cta" type="button" onClick={onConsultation}>
          {localize("See My Treatment Options", "Узнать о вариантах лечения")}
          <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
        </button>
      </section>
    </section>
  );
}
