import { useEffect, useState } from "react";
import { SITE } from "../data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`} id="top">
      <div className="container header__inner">
        <a href="/#top" className="logo" aria-label="Zur Startseite">
          <span className="logo__mark" aria-hidden="true">
            ✦
          </span>
          <span className="logo__text">
            {SITE.brand} <em>&</em> {SITE.brandAccent}
          </span>
        </a>

        <nav className="nav" aria-label="Hauptnavigation">
          <a href="/#services">{SITE.nav.services}</a>
          <a href="/#team">{SITE.nav.team}</a>
          <a href="/#booking" className="nav__cta">
            {SITE.nav.book}
          </a>
        </nav>

        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="mobile-menu" id="mobile-menu" hidden={!menuOpen}>
        <a href="/#services" onClick={closeMenu}>
          {SITE.nav.services}
        </a>
        <a href="/#team" onClick={closeMenu}>
          {SITE.nav.team}
        </a>
        <a href="/#booking" onClick={closeMenu}>
          {SITE.nav.book}
        </a>
      </div>
    </header>
  );
}
