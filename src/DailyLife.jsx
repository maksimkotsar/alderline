import "./daily-life.css";
import { assetUrl } from "./assetUrl.js";

const stories = [
  {
    image: "meal-discomfort",
    width: 515,
    height: 397,
    alt: "A man holding his cheek during a meal",
    title: "I just want to eat normally.",
    description: <>
      Planning every meal around what you can chew <br />
      turns a basic part of life into work. Loose dentures <br />
      and painful teeth can make even your favorite <br />
      foods stressful.
    </>,
  },
  {
    image: "covering-smile",
    width: 505,
    height: 448,
    alt: "A woman covering her smile during a conversation",
    title: <>I’m always thinking <br />about my teeth.</>,
    description: <>
      You notice them while talking. You hide them in <br />
      photos. Instead of enjoying the moment, you worry <br />
      about what other people might see.
    </>,
  },
  {
    image: "dental-paperwork",
    width: 515,
    height: 397,
    alt: "A man looking at paperwork beside a denture case",
    title: <>I’m tired of managing <br />the same problem.</>,
    description: <>
      Adhesive. Adjustments. Another broken tooth. <br />
      Another repair. Another dental bill. You want a more <br />
      stable, long-term solution instead of another <br />
      temporary fix.
    </>,
  },
];

export function DailyLife() {
  return (
    <section className="daily-life" id="daily-life" aria-labelledby="daily-life-title">
      <h2 className="daily-life-title" id="daily-life-title">
        When Your Teeth Start{" "}
        <em>Running Your Day.</em>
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
