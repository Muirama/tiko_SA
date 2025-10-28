import './App.css'

function App() {
  return (
    <div className="app">
      {/* Header / Navigation */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>TIKO SA</h1>
            <p className="tagline">Depuis 1968</p>
          </div>
          <nav className="nav">
            <a href="#accueil">Accueil</a>
            <a href="#apropos">À propos</a>
            <a href="#produits">Produits</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Section Hero */}
      <section id="accueil" className="hero">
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

      {/* Section À propos */}
      <section id="apropos" className="about">
        <div className="container">
          <h2 className="section-title">À propos de TIKO</h2>
          <div className="about-content">
            <div className="about-text">
              <h3>Notre Histoire</h3>
              <p>
                Fondée en 1968, TIKO SA est une entreprise malgache pionnière dans le secteur 
                agro-alimentaire. Depuis plus de 50 ans, nous nous engageons à fournir des 
                produits laitiers et alimentaires de haute qualité aux familles malgaches.
              </p>
              <h3>Notre Mission</h3>
              <p>
                Offrir des produits nutritifs, sains et savoureux, tout en soutenant les 
                producteurs locaux et en contribuant au développement de l'agriculture malgache.
              </p>
              <h3>Nos Valeurs</h3>
              <ul className="values-list">
                <li>✓ Qualité et Excellence</li>
                <li>✓ Savoir-faire Malgache</li>
                <li>✓ Innovation et Tradition</li>
                <li>✓ Engagement Responsable</li>
              </ul>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <span>🏭</span>
                <p>Notre entreprise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Produits */}
      <section id="produits" className="products">
        <div className="container">
          <h2 className="section-title">Nos Produits</h2>
          <p className="section-subtitle">
            Une gamme variée de produits laitiers et alimentaires pour tous les goûts
          </p>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-icon">🥛</div>
              <h3>Yaourts</h3>
              <p>
                Yaourts nature, aux fruits, brassés - Une variété de saveurs 
                pour petits et grands
              </p>
            </div>
            <div className="product-card">
              <div className="product-icon">🧈</div>
              <h3>Beurre</h3>
              <p>
                Beurre doux et demi-sel, fabriqué avec du lait de qualité 
                pour vos recettes
              </p>
            </div>
            <div className="product-card">
              <div className="product-icon">🧀</div>
              <h3>Fromages</h3>
              <p>
                Une sélection de fromages locaux et variés pour tous les moments
              </p>
            </div>
            <div className="product-card">
              <div className="product-icon">🥤</div>
              <h3>Boissons Lactées</h3>
              <p>
                Laits aromatisés et boissons lactées nutritives et délicieuses
              </p>
            </div>
            <div className="product-card">
              <div className="product-icon">🍮</div>
              <h3>Desserts</h3>
              <p>
                Crèmes desserts, flans et autres gourmandises lactées
              </p>
            </div>
            <div className="product-card">
              <div className="product-icon">🥗</div>
              <h3>Autres Produits</h3>
              <p>
                Une gamme complète de produits alimentaires de qualité
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Contact */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Nous Contacter</h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h4>Adresse</h4>
                  <p>Antsirabe, Madagascar</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📞</div>
                <div>
                  <h4>Téléphone</h4>
                  <p>+261 20 XX XXX XX</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div>
                  <h4>Email</h4>
                  <p>contact@tiko.mg</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🕒</div>
                <div>
                  <h4>Horaires</h4>
                  <p>Lundi - Vendredi: 8h - 17h</p>
                  <p>Samedi: 8h - 12h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>TIKO SA</h3>
              <p>Leader malgache de l'agro-alimentaire depuis 1968</p>
            </div>
            <div className="footer-section">
              <h4>Liens Rapides</h4>
              <ul>
                <li><a href="#accueil">Accueil</a></li>
                <li><a href="#apropos">À propos</a></li>
                <li><a href="#produits">Produits</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Suivez-nous</h4>
              <div className="social-links">
                <a href="#" className="social-link">Facebook</a>
                <a href="#" className="social-link">Instagram</a>
                <a href="#" className="social-link">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 TIKO SA. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
