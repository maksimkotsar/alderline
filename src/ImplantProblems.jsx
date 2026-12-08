import "./implant-problems.css";
import { assetUrl } from "./assetUrl.js";

const problems = [
  {
    title: <>You struggle with <br />removable dentures</>,
    description: <>Your dentures move, rub against your <br />gums or require adhesive to stay in place.</>,
  },
  {
    title: <>You avoid <br />certain foods</>,
    description: <>Eating has become a daily compromise <br />between what you want and what you <br />can actually chew.</>,
  },
  {
    title: <>Your teeth keep <br />breaking</>,
    description: <>You spend money on dental repairs, <br />but the same problems keep <br />coming back.</>,
  },
  {
    title: <>You hide <br />your smile</>,
    description: <>You automatically close your mouth <br />in photos and feel uncomfortable <br />smiling around others.</>,
  },
  {
    title: <>You are facing <br />multiple extractions</>,
    description: <>You have been told that most or all of <br />your teeth may need to be replaced.</>,
  },
  {
    title: "You want a second opinion",
    description: <>You have already received an expensive <br />dental implant quote and want to understand <br />your alternatives.</>,
  },
];

export function ImplantProblems({ onConsultation }) {
  return (
    <section className="implant-problems" id="implant-problems" aria-labelledby="implant-problems-title">
      <header className="implant-problems-intro">
        <p className="implant-problems-eyebrow">Full-Arch Implants <span aria-hidden="true">•</span></p>
        <h2 id="implant-problems-title">Is This the Problem You’re Trying to Solve?</h2>
        <p className="implant-problems-summary">
          Full-arch dental implants may be the solution when living with damaged, missing or uncomfortable teeth becomes increasingly difficult.
        </p>
      </header>

      <ol className="implant-problems-list" role="list">
        {problems.map(({ title, description }, index) => (
          <li className="implant-problem" key={index}>
            <span className="implant-problem-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>

      <button className="pill implant-problems-cta" type="button" onClick={onConsultation}>
        Find Out If I Qualify
        <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
      </button>
    </section>
  );
}
