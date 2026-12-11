import { useState } from "react";
import { assetUrl } from "./assetUrl.js";
import { clinicName, siteLinks } from "./clinic.js";
import { localize } from "./locale.js";
import "./site-footer.css";

const nameLabel = localize("Full name", "Имя и фамилия");
const phoneLabel = localize("Phone number", "Номер телефона");
const descriptionLabel = localize("Describe your problem", "Опишите вашу ситуацию");
const dateLabel = localize("Preferred date", "Желаемая дата");

function FooterBooking() {
  const [reviewed, setReviewed] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const today = new Date();
  const earliest = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  function reviewRequest(event) {
    event.preventDefault();
    setReviewed(true);
  }

  return (
    <form className="footer-booking" aria-labelledby="footer-title" onSubmit={reviewRequest} onChange={() => setReviewed(false)}>
      <div className="footer-fields">
        <label className="footer-field">
          <img src={assetUrl("footer-icon-user.png")} alt="" />
          <input name="name" aria-label={nameLabel} placeholder={nameLabel} autoComplete="name" required />
        </label>
        <label className="footer-field">
          <img src={assetUrl("footer-icon-phone.png")} alt="" />
          <input name="phone" aria-label={phoneLabel} placeholder={phoneLabel} type="tel" autoComplete="tel" required />
        </label>
        <label className="footer-field">
          <img src={assetUrl("footer-icon-message.png")} alt="" />
          <textarea name="description" aria-label={descriptionLabel} placeholder={descriptionLabel} rows="1" />
        </label>
        <label className="footer-field footer-date">
          <img src={assetUrl("footer-icon-date.png")} alt="" />
          <input name="preferredDate" aria-label={dateLabel} type="date" min={earliest} value={preferredDate} onChange={(event) => setPreferredDate(event.currentTarget.value)} data-empty={!preferredDate} required />
          {!preferredDate && <span aria-hidden="true">{dateLabel}</span>}
        </label>
      </div>
      <button className="pill footer-book-cta" type="submit">
        {localize("Book Consultation", "Записаться на консультацию")}
        <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
      </button>
      <p className="footer-booking-status" role="status">{reviewed && localize("Your details are ready. Online booking is currently unavailable.", "Данные заполнены. Онлайн-запись временно недоступна.")}</p>
    </form>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contacts" aria-labelledby="footer-title">
      <div className="footer-intro">
        <div className="footer-copy">
          <h2 id="footer-title">{localize(<>Let’s Begin Your <br />Smile <em>Journey</em></>, <>Первый шаг <br /><em>к новой улыбке</em></>)}</h2>
          <p>{localize(<>From your first consultation to your final result, <br />we create a treatment experience tailored to your <br />needs, comfort and long-term smile.</>, "От первой консультации до установки постоянного протеза мы учитываем ваши потребности и заботимся о вашем комфорте.")}</p>
        </div>
        <FooterBooking />
      </div>

      <div className="footer-watermark" aria-hidden="true"><span>{clinicName}</span></div>

      <div className="footer-contacts" aria-label={localize("Contact information", "Контактная информация")}>
        <a className="footer-brand" href="#home">
          <img src={assetUrl("footer-icon-tooth.png")} alt="" />
          {clinicName}
        </a>
        <div className="footer-contact-item">
          <img src={assetUrl("footer-icon-phone.png")} alt="" />
          <div><h3>{localize("Phone", "Телефон")}</h3><p>+1 (212) 555-0148</p></div>
        </div>
        <div className="footer-contact-item">
          <img src={assetUrl("footer-icon-email.png")} alt="" />
          <div><h3>{localize("Email", "Электронная почта")}</h3><p>hello@alderline.com</p></div>
        </div>
        <div className="footer-contact-item">
          <img src={assetUrl("footer-icon-location.png")} alt="" />
          <div>
            <h3>{localize("New York Office", "Клиника в Нью-Йорке")}</h3>
            <address>100 Alderline Avenue, Suite 200<br />{localize("New York, NY 10036, USA", "Нью-Йорк, NY 10036, США")}</address>
          </div>
        </div>
        <div className="footer-contact-item">
          <img src={assetUrl("footer-icon-clock.png")} alt="" />
          <div><h3>{localize("Consultations", "Консультации")}</h3><p>{localize("By appointment", "По предварительной записи")}</p></div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {clinicName}. {localize("All rights reserved.", "Все права защищены.")}</p>
        <nav aria-label={localize("Footer navigation", "Меню в подвале сайта")}>
          {siteLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
