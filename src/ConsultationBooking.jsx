import { assetUrl } from "./assetUrl.js";
import { localize } from "./locale.js";
import "./consultation-booking.css";

const topics = [
  { icon: "options", label: localize(<>Treatment <br />options</>, "Варианты лечения") },
  { icon: "results", label: localize(<>Expected <br />results</>, "Ожидаемый результат") },
  { icon: "timeline", label: localize(<>Recovery <br />timeline</>, "Сроки заживления") },
  { icon: "cost", label: localize(<>Estimated <br />cost</>, "Примерная стоимость") },
];

const contactFields = [
  { name: "firstName", label: localize("First Name", "Имя"), type: "text", autoComplete: "given-name", icon: "user" },
  { name: "lastName", label: localize("Last Name", "Фамилия"), type: "text", autoComplete: "family-name", icon: "user" },
  { name: "phone", label: localize("Phone Number", "Номер телефона"), type: "tel", autoComplete: "tel", icon: "phone", wide: true },
  { name: "email", label: localize("Email Address", "Электронная почта"), type: "email", autoComplete: "email", icon: "email", wide: true },
];

const situations = [
  { value: "missing-teeth", label: localize("I have missing or failing teeth", "У меня отсутствуют или разрушены зубы") },
  { value: "removable-dentures", label: localize("I currently wear removable dentures", "Я ношу съёмный протез") },
  { value: "teeth-replacement", label: localize("I need to replace most or all of my teeth", "Мне нужно восстановить большинство или все зубы") },
  { value: "existing-quote", label: localize("I already have an implant treatment quote", "У меня уже есть смета на имплантацию") },
  { value: "exploring", label: localize("I’m exploring my options", "Я пока изучаю варианты") },
];

export function ConsultationBooking() {
  return (
    <section className="consultation-booking" id="book-consultation" aria-labelledby="booking-title">
      <img className="booking-portrait" src={assetUrl("booking-portrait.webp")} alt="" width="472" height="835" loading="lazy" />

      <div className="booking-copy">
        <h2 className="booking-title" id="booking-title">
          {localize(<><span>Leave With Answers,</span>{" "}<em>Not Another</em>{" "}<strong>Sales Pitch.</strong></>, <><span>Получите ответы</span>{" "}<em>на свои вопросы</em></>)}
        </h2>
        <p className="booking-description">
          {localize(<>Find out whether fixed dental implants are right for you. <br />
          Understand your treatment options, expected results, <br />
          recovery timeline and estimated cost before making <br />
          a decision.</>, "Узнайте, подойдут ли вам несъёмные зубы на имплантах. Обсудите варианты лечения, ожидаемый результат, сроки восстановления и примерную стоимость до принятия решения.")}
        </p>
        <p className="booking-lead">{localize("Your next step starts with a personalized consultation.", "Первый шаг — индивидуальная консультация.")}</p>

        <ul className="booking-topics" aria-label={localize("What your consultation covers", "Темы консультации")}>
          {topics.map(({ icon, label }) => (
            <li key={icon}><img src={assetUrl(`booking-icon-${icon}.png`)} alt="" /><span>{label}</span></li>
          ))}
        </ul>
      </div>

      <form className="booking-form" aria-labelledby="booking-form-title" onSubmit={(event) => event.preventDefault()}>
        <h3 id="booking-form-title">{localize(<>Schedule Your Dental <br />Implant Consultation</>, "Запись на консультацию по имплантации")}</h3>
        <div className="booking-fields">
          {contactFields.map(({ name, label, type, autoComplete, icon, wide }) => (
            <label key={name} className={wide ? "booking-field booking-field-wide" : "booking-field"}>
              <span>{label}</span>
              <img src={assetUrl(`booking-icon-${icon}.png`)} alt="" />
              <input name={name} type={type} autoComplete={autoComplete} placeholder={label} required />
            </label>
          ))}
        </div>

        <fieldset className="booking-situations">
          <legend>{localize("What best describes your situation?", "Какой вариант описывает вашу ситуацию?")}</legend>
          {situations.map(({ value, label }) => (
            <label key={value}>
              <input name="situation" type="radio" value={value} required />
              {label}
            </label>
          ))}
        </fieldset>

        <button className="pill booking-submit" type="submit">
          {localize("Schedule My Consultation", "Записаться на консультацию")}
          <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
        </button>
        <p className="booking-note">{localize("Understand your options first. Decide about treatment second.", "Сначала обсудим варианты, а затем вы примете решение.")}</p>
      </form>
    </section>
  );
}
