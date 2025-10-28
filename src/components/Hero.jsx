function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero-background">
        <img src="/logo.jpg" alt="" className="hero-logo-bg" />
      </div>
      <div className="hero-content">
        <h2 className="hero-title">Bienvenue chez TIKO</h2>
        <p className="hero-subtitle">
          Leader Malgache de l'Agro-alimentaire depuis plus de 50 ans
        </p>
        <p className="hero-description">
          Des produits laitiers de qualité pour toute la famille
        </p>
        <button className="cta-button">Découvrir nos produits</button>
      </div>
    </section>
  );
}

export default Hero;
