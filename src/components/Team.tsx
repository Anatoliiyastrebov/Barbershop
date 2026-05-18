import type { CSSProperties } from "react";
import { SITE } from "../data/site";
import { Reveal } from "./Reveal";

export function Team() {
  const { team } = SITE;

  return (
    <section className="team" id="team">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{team.eyebrow}</p>
          <h2>{team.title}</h2>
          <p className="section-head__sub">{team.sub}</p>
        </Reveal>

        <div className="team-grid">
          {team.members.map((member) => (
            <Reveal key={member.name} as="article" className="barber-card">
              <div
                className="barber-card__photo"
                style={{ "--hue": member.hue } as CSSProperties}
              >
                <span className="barber-card__initials">{member.initials}</span>
              </div>
              <div className="barber-card__body">
                <h3>{member.name}</h3>
                <p className="barber-card__role">{member.role}</p>
                <p>{member.bio}</p>
                <ul className="barber-card__tags">
                  {member.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
