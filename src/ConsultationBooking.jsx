import { useState } from "react";
import { assetUrl } from "./assetUrl.js";
import "./consultation-booking.css";

const topics = [
  { icon: "options", label: <>Treatment <br />options</> },
  { icon: "results", label: <>Expected <br />results</> },
  { icon: "timeline", label: <>Recovery <br />timeline</> },
  { icon: "cost", label: <>Estimated <br />cost</> },
];

const contactFields = [
  { name: "firstName", label: "First Name", type: "text", autoComplete: "given-name", icon: "user" },
  { name: "lastName", label: "Last Name", type: "text", autoComplete: "family-name", icon: "user" },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", icon: "phone", wide: true },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", icon: "email", wide: true },
];

const situations = [
  { value: "missing-teeth", label: "I have missing or failing teeth" },
  { value: "removable-dentures", label: "I currently wear removable dentures" },
  { value: "teeth-replacement", label: "I need to replace most or all of my teeth" },
  { value: "existing-quote", label: "I already have an implant treatment quote" },
  { value: "exploring", label: "I’m exploring my options" },
];

export function ConsultationBooking() {
  const [reviewed, setReviewed] = useState(false);

  function reviewRequest(event) {
    event.preventDefault();
    setReviewed(true);
  }

  return (
    <section className="consultation-booking" id="book-consultation" aria-labelledby="booking-title">
      <img className="booking-portrait" src={assetUrl("booking-portrait.webp")} alt="" width="472" height="835" loading="lazy" />

      <div className="booking-copy">
        <h2 className="booking-title" id="booking-title">
          <span>Leave With Answers,</span>{" "}
          <em>Not Another</em>{" "}
          <strong>Sales Pitch.</strong>
        </h2>
        <p className="booking-description">
          Find out whether fixed dental implants are right for you. <br />
          Understand your treatment options, expected results, <br />
          recovery timeline and estimated cost before making <br />
          a decision.
        </p>
        <p className="booking-lead">Your next step starts with a personalized consultation.</p>

        <ul className="booking-topics" aria-label="What your consultation covers">
          {topics.map(({ icon, label }) => (
            <li key={icon}><img src={assetUrl(`booking-icon-${icon}.png`)} alt="" /><span>{label}</span></li>
          ))}
        </ul>
      </div>

      <form className="booking-form" aria-labelledby="booking-form-title" onSubmit={reviewRequest} onChange={() => setReviewed(false)}>
        <h3 id="booking-form-title">Schedule Your Dental <br />Implant Consultation</h3>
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
          <legend>What best describes your situation?</legend>
          {situations.map(({ value, label }) => (
            <label key={value}>
              <input name="situation" type="radio" value={value} required />
              {label}
            </label>
          ))}
        </fieldset>

        <button className="pill booking-submit" type="submit">
          Schedule My Consultation
          <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
        </button>
        <p className="booking-note">Understand your options first. Decide about treatment second.</p>
        <p className="booking-status" role="status">{reviewed && "Your details are ready. Online booking must be connected to submit a request."}</p>
      </form>
    </section>
  );
}
