import { SITE } from "../data/site";

export function PortfolioNotice() {
  return (
    <aside className="portfolio-notice" role="note" aria-label="Hinweis zum Portfolio-Beispiel">
      <div className="container portfolio-notice__inner">
        <span className="portfolio-notice__badge" aria-hidden="true">
          Portfolio
        </span>
        <p>{SITE.portfolio.banner}</p>
      </div>
    </aside>
  );
}
