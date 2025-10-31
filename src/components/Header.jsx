import { useState, useEffect } from "react";
import '../styles/Header.css';

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // close menu on resize to desktop
    function onResize() {
      if (window.innerWidth > 768) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-inner">
        <div className="logo">
          <a
            href="#accueil"
            className="logo-link"
            aria-label="Aller à l'accueil"
          >
            <img src="/logo.jpg" alt="Logo TIKO" className="logo-image" />
            <div className="logo-text">
              <h1>TIKO SA</h1>
              <p className="tagline">Depuis 1968</p>
            </div>
          </a>
        </div>

        <button
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`nav ${open ? "open" : ""}`}
          aria-label="Navigation principale"
        >
          <a href="#accueil" onClick={() => setOpen(false)}>
            Accueil
          </a>
          <a href="#apropos" onClick={() => setOpen(false)}>
            À propos
          </a>
          <a href="#produits" onClick={() => setOpen(false)}>
            Produits
          </a>
          <a href="#contact" onClick={() => setOpen(false)}>
            Contact
          </a>
          <a
            href="#produits"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Découvrir
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
