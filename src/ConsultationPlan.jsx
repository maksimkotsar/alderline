import "./consultation-plan.css";
import { assetUrl } from "./assetUrl.js";

const topics = [
  {
    icon: "options",
    title: <>Discover your <br />treatment options</>,
    description: <>Understand whether All-on-4, All-on-6 <br />or another dental treatment may be <br />appropriate for you.</>,
  },
  {
    icon: "clinical",
    title: <>Understand your <br />clinical situation</>,
    description: "Discuss your oral health, available bone and any additional procedures you may need.",
  },
  {
    icon: "timeline",
    title: <>See your treatment <br />timeline</>,
    description: <>Learn what happens on surgery day, <br />during recovery and when your final <br />teeth can be placed.</>,
  },
  {
    icon: "cost",
    title: <>Get a clear <br />cost breakdown</>,
    description: <>Understand the estimated cost of implants, <br />surgery, temporary teeth, final restorations <br />and additional procedures.</>,
  },
  {
    icon: "payment",
    title: <>Explore payment <br />options</>,
    description: "Discuss available payment arrangements and the overall financial commitment before starting treatment.",
  },
  {
    icon: "questions",
    title: <>Ask every question <br />you have</>,
    description: "Get answers about discomfort, recovery, appearance, maintenance and potential treatment risks.",
  },
];

export function ConsultationPlan({ onConsultation }) {
  return (
    <section className="consultation-plan" id="consultation-plan" aria-labelledby="consultation-plan-title">
      <div className="planning-layout">
        <div className="planning-intro">
          <p className="planning-eyebrow">Consultation &amp; Planning</p>
          <h2 id="consultation-plan-title" className="planning-title">
            Get a Written <br />Full-Arch Plan <em>Before You <br />Decide</em>
          </h2>
          <p className="planning-description">
            You don't need to make a major treatment <br />
            decision without understanding what you're <br />
            paying for, how the procedure works and what <br />
            results you can reasonably expect. Start with a <br />
            personalized dental implant consultation.
          </p>
          <button type="button" className="pill planning-cta" onClick={onConsultation}>
            Get My Treatment Plan
            <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
          </button>
          <p className="planning-note">Understand your options first. Decide about <br />treatment second.</p>
          <img
            className="planning-photo"
            src={assetUrl("planning-consultation.webp")}
            alt="A dentist explaining an implant treatment plan on a monitor"
            width="501"
            height="378"
            loading="lazy"
          />
        </div>

        <ul className="planning-topics" aria-label="What to discuss at your consultation">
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
