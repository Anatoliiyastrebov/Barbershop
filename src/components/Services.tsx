import { SITE } from "../data/site";
import { Reveal } from "./Reveal";

export function Services() {
  const { services } = SITE;

  return (
    <section className="services" id="services">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{services.eyebrow}</p>
          <h2>{services.title}</h2>
          <p className="section-head__sub">{services.sub}</p>
        </Reveal>

        <div className="price-grid">
          {services.items.map((item) => (
            <Reveal
              key={item.id}
              as="article"
              className={`price-card${item.featured ? " price-card--featured" : ""}`}
            >
              {item.featured && "badge" in item && (
                <span className="price-card__badge">{item.badge}</span>
              )}
              <div className="price-card__top">
                <h3>{item.name}</h3>
                <span className="price-card__price">{item.price}</span>
              </div>
              <p>{item.desc}</p>
              <span className="price-card__time">{item.duration}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
