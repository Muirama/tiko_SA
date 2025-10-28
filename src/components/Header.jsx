function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <img src="/logo.jpg" alt="Logo TIKO" className="logo-image" />
          <div className="logo-text">
            <h1>TIKO SA</h1>
            <p className="tagline">Depuis 1968</p>
          </div>
        </div>
        <nav className="nav">
          <a href="#accueil">Accueil</a>
          <a href="#apropos">À propos</a>
          <a href="#produits">Produits</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
