import "./implant-problems.css";
import { assetUrl } from "./assetUrl.js";
import { localize } from "./locale.js";

const problems = [
  {
    title: localize(<>You struggle with <br />removable dentures</>, "Вам неудобно со съёмным протезом"),
    description: localize(<>Your dentures move, rub against your <br />gums or require adhesive to stay in place.</>, "Протез смещается, натирает дёсны или держится только с помощью клея."),
  },
  {
    title: localize(<>You avoid <br />certain foods</>, "Вы отказываетесь от любимых продуктов"),
    description: localize(<>Eating has become a daily compromise <br />between what you want and what you <br />can actually chew.</>, "При выборе еды приходится думать о том, что вы сможете прожевать."),
  },
  {
    title: localize(<>Your teeth keep <br />breaking</>, "Зубы продолжают ломаться"),
    description: localize(<>You spend money on dental repairs, <br />but the same problems keep <br />coming back.</>, "Вы тратите деньги на восстановление зубов, а проблемы повторяются."),
  },
  {
    title: localize(<>You hide <br />your smile</>, "Вы стесняетесь улыбаться"),
    description: localize(<>You automatically close your mouth <br />in photos and feel uncomfortable <br />smiling around others.</>, "На фото вы невольно сжимаете губы, а при общении вам неловко улыбаться."),
  },
  {
    title: localize(<>You are facing <br />multiple extractions</>, "Вам предстоит удаление нескольких зубов"),
    description: localize(<>You have been told that most or all of <br />your teeth may need to be replaced.</>, "Врач предупредил, что, возможно, придётся заменить большую часть зубов или весь зубной ряд."),
  },
  {
    title: localize("You want a second opinion", "Вам нужно второе мнение"),
    description: localize(<>You have already received an expensive <br />dental implant quote and want to understand <br />your alternatives.</>, "Вы уже получили смету на имплантацию и хотите узнать, какие ещё варианты доступны."),
  },
];

export function ImplantProblems({ onConsultation }) {
  return (
    <section className="implant-problems" id="implant-problems" aria-labelledby="implant-problems-title">
      <header className="implant-problems-intro">
        <p className="implant-problems-eyebrow">{localize("Full-Arch Implants", "Восстановление зубов на имплантах")} <span aria-hidden="true">•</span></p>
        <h2 id="implant-problems-title">{localize("Is This the Problem You’re Trying to Solve?", "Знакома ли вам одна из этих ситуаций?")}</h2>
        <p className="implant-problems-summary">
          {localize("Full-arch dental implants may be the solution when living with damaged, missing or uncomfortable teeth becomes increasingly difficult.", "Восстановление всей челюсти на имплантах может подойти, если отсутствующие или разрушенные зубы либо неудобный протез мешают вам в повседневной жизни.")}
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
        {localize("Find Out If I Qualify", "Подойдёт ли мне имплантация?")}
        <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
      </button>
    </section>
  );
}
