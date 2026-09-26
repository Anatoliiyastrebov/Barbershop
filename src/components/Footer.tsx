import { SITE } from "../data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="/#top" className="logo logo--footer" aria-label="Zur Startseite">
          <span className="logo__mark" aria-hidden="true">
            ✦
          </span>
          <span className="logo__text">
            {SITE.brand} <em>&</em> {SITE.brandAccent}
          </span>
        </a>

        <p className="footer__portfolio" role="note">
          {SITE.portfolio.footer}
        </p>

        <p className="footer__copy">{SITE.footer.copyright}</p>

        <div className="footer__links">
          <a href={SITE.footer.phoneHref}>{SITE.footer.phone}</a>
          <a href="/impressum">Impressum</a>
          <a href="/datenschutz">Datenschutz</a>
        </div>
      </div>
    </footer>
  );
}
