import { SITE } from "../data/site";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grain" />
        <div className="hero__glow" />
      </div>

      <div className="container hero__content">
        <Reveal>
          <p className="eyebrow">
            {SITE.tagline} · {SITE.since}
          </p>
        </Reveal>

        <Reveal>
          <h1 className="hero__title">
            {SITE.hero.title[0]}
            <br />
            <span>{SITE.hero.title[1]}</span>
          </h1>
        </Reveal>

        <Reveal>
          <p className="hero__lead">{SITE.hero.lead}</p>
        </Reveal>

        <Reveal>
          <div className="hero__actions">
            <a href="#booking" className="btn btn--primary">
              {SITE.hero.ctaPrimary}
            </a>
            <a href="#services" className="btn btn--ghost">
              {SITE.hero.ctaSecondary}
            </a>
          </div>
        </Reveal>

        <Reveal>
          <dl className="hero__stats">
            {SITE.hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
