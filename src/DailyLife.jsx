import "./daily-life.css";
import { assetUrl } from "./assetUrl.js";
import { localize } from "./locale.js";

const stories = [
  {
    image: "meal-discomfort",
    width: 515,
    height: 397,
    alt: localize("A man holding his cheek during a meal", "Мужчина держится за щёку во время еды"),
    title: localize("I just want to eat normally.", "Я просто хочу нормально есть."),
    description: localize(<>
      Planning every meal around what you can chew <br />
      turns a basic part of life into work. Loose dentures <br />
      and painful teeth can make even your favorite <br />
      foods stressful.
    </>, "Приходится заранее решать, что вы сможете прожевать. Из-за подвижного протеза или боли в зубах даже любимые блюда могут вызывать тревогу."),
  },
  {
    image: "covering-smile",
    width: 505,
    height: 448,
    alt: localize("A woman covering her smile during a conversation", "Женщина прикрывает улыбку во время разговора"),
    title: localize(<>I’m always thinking <br />about my teeth.</>, "Я всё время думаю о зубах."),
    description: localize(<>
      You notice them while talking. You hide them in <br />
      photos. Instead of enjoying the moment, you worry <br />
      about what other people might see.
    </>, "Вы думаете о зубах во время разговора и прячете улыбку на фотографиях. Беспокойство о том, что заметят окружающие, мешает наслаждаться моментом."),
  },
  {
    image: "dental-paperwork",
    width: 515,
    height: 397,
    alt: localize("A man looking at paperwork beside a denture case", "Мужчина изучает документы рядом с футляром для протеза"),
    title: localize(<>I’m tired of managing <br />the same problem.</>, "Я устал решать одну и ту же проблему."),
    description: localize(<>
      Adhesive. Adjustments. Another broken tooth. <br />
      Another repair. Another dental bill. You want a more <br />
      stable, long-term solution instead of another <br />
      temporary fix.
    </>, "Клей для протеза, очередная коррекция, ещё один сломанный зуб и новый счёт за ремонт. Хочется найти решение, которое прослужит долго."),
  },
];

export function DailyLife() {
  return (
    <section className="daily-life" id="daily-life" aria-labelledby="daily-life-title">
      <h2 className="daily-life-title" id="daily-life-title">
        {localize("When Your Teeth Start", "Когда проблемы с зубами")}{" "}
        <em>{localize("Running Your Day.", "мешают жить.")}</em>
      </h2>

      <div className="daily-life-grid">
        {stories.map(({ image, width, height, alt, title, description }) => (
          <article className="daily-life-story" key={image}>
            <img src={assetUrl(`${image}.webp`)} alt={alt} width={width} height={height} loading="lazy" />
            <div className="daily-life-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
