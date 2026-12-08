import "./patient-stories.css";
import { assetUrl } from "./assetUrl.js";

const cases = [
  {
    id: "ms",
    patient: "M.S.",
    width: 310,
    height: 324,
    title: "From Loose Dentures to Fixed Zirconia Teeth",
    description: <>After struggling with missing teeth and unstable <br />removable dentures, M.S. underwent full-mouth implant <br />rehabilitation.</>,
    implants: ["8 implants", "4 per arch"],
    arches: ["two-arches", "2 arches", "Upper and lower"],
    timing: ["1 day", <>Fixed temporary <br />teeth</>],
    restoration: <>Final fixed <br />bridges</>,
    result: "Both arches restored with fixed zirconia bridges.",
    clinic: "Portland Perio Implant Center",
    source: "https://portlandperioimplantcenter.com/double-zirconia-all-on-4-dental-implants/",
  },
  {
    id: "tami",
    patient: "Tami",
    width: 310,
    height: 310,
    title: "Restoring a Stable Lower Arch",
    description: <>Years of missing lower teeth and damaged remaining <br />teeth made everyday chewing increasingly difficult.</>,
    implants: ["4 implants", "Lower arch"],
    arches: ["one-arch", "1 arch", <>Complete lower <br />restoration</>],
    timing: ["1 day", <>Temporary <br />teeth</>],
    restoration: <>Final fixed <br />restoration</>,
    result: "A fixed lower arch with improved chewing function.",
    clinic: "Portland Perio Implant Center",
    source: "https://portlandperioimplantcenter.com/lower-all-on-4-zirconia-case-study-tami/",
  },
  {
    id: "dominika",
    patient: "Dominika",
    width: 312,
    height: 309,
    title: "Full-Mouth Rehabilitation",
    description: <>An infected upper bridge, missing teeth and a damaged <br />lower denture required comprehensive dental rehabilitation.</>,
    implants: ["12 implants", "6 per arch"],
    arches: ["two-arches", "2 arches", "Upper and lower"],
    timing: ["3 months", <>Approximate <br />healing period</>],
    restoration: <>Final fixed <br />bridges</>,
    result: "Both arches restored with fixed zirconia teeth.",
    clinic: "Advani Implant Institute",
    source: "https://advaniimplantinstitute.com/case-dominika-all-on-6-upper-lower",
  },
];

function CaseStudy({ study }) {
  const { id, patient, title, description, width, height, implants, arches, timing, restoration, result, clinic, source } = study;
  const stats = [
    ["implant", ...implants],
    arches,
    ["calendar", ...timing],
    ["zirconia", "Zirconia", restoration],
  ];

  return (
    <article className="patient-case" aria-labelledby={`case-title-${id}`}>
      <img className="case-portrait" src={assetUrl(`case-portrait-${id}.webp`)} alt="" width={width} height={height} loading="lazy" />
      <div className="case-content">
        <h3 id={`case-title-${id}`}>{title}</h3>
        <div className="case-summary">
          <span className="case-patient">Patient: {patient}</span>
          <p>{description}</p>
        </div>

        <dl className="case-stats">
          {stats.map(([icon, label, detail]) => (
            <div className="case-stat" key={icon}>
              <dt><img src={assetUrl(`case-icon-${icon}.png`)} alt="" loading="lazy" />{label}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>

        <p className="case-result"><strong>Result:</strong> {result}</p>
        <p className="case-source">
          Clinical case: <a href={source} aria-label={`Read ${patient}’s clinical case at ${clinic}`}>{clinic}</a>.
        </p>
      </div>
    </article>
  );
}

export function PatientStories({ onConsultation }) {
  return (
    <section className="patient-stories" id="patient-stories" aria-labelledby="patient-stories-title">
      <header className="patient-stories-intro">
        <h2 id="patient-stories-title"><span>Real Patients.</span> <br />Real Treatment Results.</h2>
        <p>
          Explore published clinical cases showing how full-arch dental implants <br />
          can address different dental conditions. <span>Portraits are illustrative.</span>
        </p>
      </header>

      <div className="patient-cases">
        {cases.map((study) => <CaseStudy key={study.id} study={study} />)}
      </div>

      <div className="patient-stories-footer">
        <button className="pill patient-stories-cta" type="button" onClick={onConsultation}>
          Explore My Treatment Options
          <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
        </button>
        <p>Individual treatment outcomes and recovery times vary.</p>
      </div>
    </section>
  );
}
