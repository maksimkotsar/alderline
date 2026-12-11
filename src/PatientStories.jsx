import "./patient-stories.css";
import { assetUrl } from "./assetUrl.js";
import { localize } from "./locale.js";

const cases = [
  {
    id: "ms",
    patient: localize("M.S.", "М. С."),
    width: 310,
    height: 324,
    title: localize("From Loose Dentures to Fixed Zirconia Teeth", "От съёмных протезов к несъёмным мостам из диоксида циркония"),
    description: localize(<>After struggling with missing teeth and unstable <br />removable dentures, M.S. underwent full-mouth implant <br />rehabilitation.</>, "У М. С. отсутствовала часть зубов, а съёмные протезы плохо держались. Обе челюсти восстановили с помощью имплантов."),
    implants: [localize("8 implants", "8 имплантов"), localize("4 per arch", "По 4 на челюсть")],
    arches: ["two-arches", localize("2 arches", "2 челюсти"), localize("Upper and lower", "Верхняя и нижняя")],
    timing: [localize("1 day", "1 день"), localize(<>Fixed temporary <br />teeth</>, "Временный несъёмный протез")],
    restoration: localize(<>Final fixed <br />bridges</>, "Постоянные несъёмные мосты"),
    result: localize("Both arches restored with fixed zirconia bridges.", "Обе челюсти восстановлены несъёмными мостами из диоксида циркония."),
  },
  {
    id: "tami",
    patient: localize("Tami", "Тами"),
    width: 310,
    height: 310,
    title: localize("Restoring a Stable Lower Arch", "Несъёмный протез на нижней челюсти"),
    description: localize(<>Years of missing lower teeth and damaged remaining <br />teeth made everyday chewing increasingly difficult.</>, "Из-за утраты части нижних зубов и разрушения оставшихся жевать с годами становилось всё труднее."),
    implants: [localize("4 implants", "4 импланта"), localize("Lower arch", "Нижняя челюсть")],
    arches: ["one-arch", localize("1 arch", "1 челюсть"), localize(<>Complete lower <br />restoration</>, "Полный нижний ряд")],
    timing: [localize("1 day", "1 день"), localize(<>Temporary <br />teeth</>, "Временные зубы")],
    restoration: localize(<>Final fixed <br />restoration</>, "Постоянный несъёмный протез"),
    result: localize("A fixed lower arch with improved chewing function.", "Несъёмный протез нижней челюсти улучшил жевательную функцию."),
  },
  {
    id: "dominika",
    patient: localize("Dominika", "Доминика"),
    width: 312,
    height: 309,
    title: localize("Full-Mouth Rehabilitation", "Восстановление зубов на обеих челюстях"),
    description: localize(<>An infected upper bridge, missing teeth and a damaged <br />lower denture required comprehensive dental rehabilitation.</>, "Инфекция в области верхнего моста, отсутствие части зубов и повреждение нижнего протеза потребовали комплексного лечения."),
    implants: [localize("12 implants", "12 имплантов"), localize("6 per arch", "По 6 на челюсть")],
    arches: ["two-arches", localize("2 arches", "2 челюсти"), localize("Upper and lower", "Верхняя и нижняя")],
    timing: [localize("3 months", "3 месяца"), localize(<>Approximate <br />healing period</>, "Примерный срок заживления")],
    restoration: localize(<>Final fixed <br />bridges</>, "Постоянные несъёмные мосты"),
    result: localize("Both arches restored with fixed zirconia teeth.", "Обе челюсти восстановлены несъёмными протезами из диоксида циркония."),
  },
];

function CaseStudy({ study }) {
  const { id, patient, title, description, width, height, implants, arches, timing, restoration, result } = study;
  const stats = [
    ["implant", ...implants],
    arches,
    ["calendar", ...timing],
    ["zirconia", localize("Zirconia", "Цирконий"), restoration],
  ];

  return (
    <article className="patient-case" aria-labelledby={`case-title-${id}`}>
      <img className="case-portrait" src={assetUrl(`case-portrait-${id}.webp`)} alt="" width={width} height={height} loading="lazy" />
      <div className="case-content">
        <h3 id={`case-title-${id}`}>{title}</h3>
        <div className="case-summary">
          <span className="case-patient">{localize("Patient:", "Пациент:")} {patient}</span>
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

        <p className="case-result"><strong>{localize("Result:", "Результат:")}</strong> {result}</p>
      </div>
    </article>
  );
}

export function PatientStories({ onConsultation }) {
  return (
    <section className="patient-stories" id="patient-stories" aria-labelledby="patient-stories-title">
      <header className="patient-stories-intro">
        <h2 id="patient-stories-title"><span>{localize("Real Patients.", "Истории пациентов.")}</span> <br />{localize("Real Treatment Results.", "Результаты лечения.")}</h2>
        <p>
          {localize(<>Explore published clinical cases showing how full-arch dental implants <br />can address different dental conditions.</>, "Посмотрите опубликованные клинические случаи восстановления всего зубного ряда на имплантах в разных ситуациях.")}
        </p>
      </header>

      <div className="patient-cases">
        {cases.map((study) => <CaseStudy key={study.id} study={study} />)}
      </div>

      <div className="patient-stories-footer">
        <button className="pill patient-stories-cta" type="button" onClick={onConsultation}>
          {localize("Explore My Treatment Options", "Узнать о вариантах лечения")}
          <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
        </button>
        <p>{localize("Individual treatment outcomes and recovery times vary.", "Результаты лечения и сроки восстановления индивидуальны.")}</p>
      </div>
    </section>
  );
}
