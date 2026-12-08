import "./implant-treatment.css";
import { assetUrl } from "./assetUrl.js";

const benefits = [
  {
    icon: "stability",
    title: <>Eat with greater <br />stability</>,
    description: "After healing, implant-supported teeth can provide a more stable bite than conventional removable dentures.",
  },
  {
    icon: "confidence",
    title: <>Smile with greater <br />confidence</>,
    description: <>Custom-designed <br />restorations take your <br />facial features, tooth shape, <br />size and color into account.</>,
  },
  {
    icon: "fixed-bridge",
    title: <>Leave removable <br />dentures behind</>,
    description: <>No daily removal, soaking <br />or denture adhesive. Your <br />fixed bridge remains <br />securely attached to <br />your implants.</>,
  },
  {
    icon: "same-day",
    title: <>Temporary teeth <br />in a single day</>,
    description: <>Eligible patients can <br />receive fixed temporary <br />teeth on the day of <br />implant surgery.</>,
  },
  {
    icon: "long-term",
    title: <>A long-term tooth <br />replacement solution</>,
    description: "Dental implants are designed for long-term function with proper oral hygiene and regular professional maintenance.",
  },
  {
    icon: "treatment-expectations",
    title: <>Know what <br />to expect</>,
    description: <>Understand your treatment <br />stages, estimated costs <br />and recovery requirements <br />before moving forward.</>,
  },
];

const steps = [
  {
    image: "imaging",
    width: 158,
    height: 91,
    title: "Consultation & Imaging",
    description: <>A dental examination and diagnostic <br />imaging help evaluate your oral health, <br />bone structure and treatment options.</>,
  },
  {
    image: "planning",
    width: 157,
    height: 89,
    title: "Personalized Treatment Plan",
    description: <>Review your recommended procedures, <br />treatment timeline and estimated cost.</>,
  },
  {
    image: "placement",
    width: 157,
    height: 86,
    title: "Implant Placement",
    description: <>Typically, 4–6 dental implants are <br />strategically placed in each arch being treated.</>,
  },
  {
    image: "temporary",
    width: 157,
    height: 79,
    title: "Temporary Teeth",
    description: <>Fixed temporary teeth may be attached <br />on surgery day when clinically appropriate.</>,
  },
  {
    image: "healing",
    width: 157,
    height: 87,
    title: "Healing & Recovery",
    description: <>Over the following months, your implants <br />integrate with the jawbone. Follow-up <br />appointments help monitor your progress.</>,
  },
  {
    image: "restoration",
    width: 157,
    height: 91,
    title: "Final Restoration",
    description: <>Once healing is complete, your final <br />custom-designed teeth are attached to <br />the implants.</>,
  },
];

export function ImplantTreatment({ onConsultation }) {
  return (
    <section className="implant-treatment" id="implant-treatment" aria-labelledby="implant-treatment-title">
      <div className="treatment-overview">
        <div className="treatment-intro">
          <h2 className="treatment-heading" id="implant-treatment-title">
            A Complete Smile <br />Supported&nbsp;by <em>4–6 Implants</em>
          </h2>
          <p>Full-arch dental implants replace an entire upper or lower set of teeth using strategically positioned implants that support a fixed, custom-designed bridge.</p>
          <p>Unlike traditional dentures, your new teeth are attached to the implants rather than resting loosely on your gums.</p>
          <img className="treatment-bridge" src={assetUrl("full-arch-bridge.webp")} alt="A full-arch bridge above four implants in a jaw model" width="501" height="315" loading="lazy" />
        </div>

        <ul className="treatment-benefits" aria-label="Benefits of full-arch implants">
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
          Your New Smile <br />in <em>6 Steps</em>
        </h2>
        <img className="treatment-crown" src={assetUrl("implant-crown.webp")} alt="A porcelain crown on a dental implant" width="439" height="391" loading="lazy" />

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
          See My Treatment Options
          <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
        </button>
      </section>
    </section>
  );
}
