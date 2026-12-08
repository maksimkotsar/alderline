import { useState } from "react";
import { assetUrl } from "./assetUrl.js";
import { clinicName } from "./clinic.js";
import "./site-footer.css";

const footerLinks = [
  ["Home", "#home"],
  ["About", "#implant-treatment"],
  ["Services", "#services"],
  ["Patient Stories", "#patient-stories"],
  ["Contacts", "#contacts"],
];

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
          <input name="name" aria-label="Full name" placeholder="Full name" autoComplete="name" required />
        </label>
        <label className="footer-field">
          <img src={assetUrl("footer-icon-phone.png")} alt="" />
          <input name="phone" aria-label="Phone number" placeholder="Phone number" type="tel" autoComplete="tel" required />
        </label>
        <label className="footer-field">
          <img src={assetUrl("footer-icon-message.png")} alt="" />
          <textarea name="description" aria-label="Describe your problem" placeholder="Describe your problem" rows="1" />
        </label>
        <label className="footer-field footer-date">
          <img src={assetUrl("footer-icon-date.png")} alt="" />
          <input name="preferredDate" aria-label="Preferred date" type="date" min={earliest} value={preferredDate} onChange={(event) => setPreferredDate(event.currentTarget.value)} data-empty={!preferredDate} required />
          {!preferredDate && <span aria-hidden="true">Preferred date</span>}
        </label>
      </div>
      <button className="pill footer-book-cta" type="submit">
        Book Consultation
        <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
      </button>
      <p className="footer-booking-status" role="status">{reviewed && "Your details are ready. Online booking is currently unavailable."}</p>
    </form>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contacts" aria-labelledby="footer-title">
      <div className="footer-intro">
        <div className="footer-copy">
          <h2 id="footer-title">Let’s Begin Your <br />Smile <em>Journey</em></h2>
          <p>From your first consultation to your final result, <br />we create a treatment experience tailored to your <br />needs, comfort and long-term smile.</p>
        </div>
        <FooterBooking />
      </div>

      <div className="footer-watermark" aria-hidden="true"><span>{clinicName}</span></div>

      <div className="footer-contacts" aria-label="Contact information">
        <a className="footer-brand" href="#home">
          <img src={assetUrl("footer-icon-tooth.png")} alt="" />
          {clinicName}
        </a>
        <div className="footer-contact-item">
          <img src={assetUrl("footer-icon-phone.png")} alt="" />
          <div><h3>Phone</h3><p>+1 (212) 555-0148</p></div>
        </div>
        <div className="footer-contact-item">
          <img src={assetUrl("footer-icon-email.png")} alt="" />
          <div><h3>Email</h3><p>hello@alderline.example</p></div>
        </div>
        <div className="footer-contact-item">
          <img src={assetUrl("footer-icon-location.png")} alt="" />
          <div>
            <h3>New York Office</h3>
            <address>100 Alderline Avenue, Suite 200<br />New York, NY 10036, USA</address>
          </div>
        </div>
        <div className="footer-contact-item">
          <img src={assetUrl("footer-icon-clock.png")} alt="" />
          <div><h3>Consultations</h3><p>By appointment</p></div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {clinicName}. All rights reserved.</p>
        <nav aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
