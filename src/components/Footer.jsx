import '../styles/Footer.css';

function Footer() {
  const contactInfo = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M8 0a5.53 5.53 0 0 0-5.5 5.5c0 3.038 5.5 10.5 5.5 10.5s5.5-7.462 5.5-10.5A5.53 5.53 0 0 0 8 0Zm0 8a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
        </svg>
      ),
      text: "Antsirabe, Madagascar",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M3.654 1.328a.678.678 0 0 1 .746-.082l2.518 1.25c.245.122.38.385.34.654l-.398 2.52a.678.678 0 0 1-.64.566 11.02 11.02 0 0 0 4.267 4.267.678.678 0 0 1 .566-.64l2.52-.398a.678.678 0 0 1 .654.34l1.25 2.518a.678.678 0 0 1-.082.746l-1.27 1.27c-.2.2-.487.272-.758.186a13.184 13.184 0 0 1-5.793-3.415A13.184 13.184 0 0 1 2.47 2.087c-.086-.271-.014-.558.186-.758l.998-.998z" />
        </svg>
      ),
      text: "+261 20 XX XXX XX",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm13.5 0L8 7.5 2.5 4H13.5Z" />
        </svg>
      ),
      text: "contact@tiko.mg",
    },
  ];

  return (
    <footer className="footer" id="contact">
      <div className="container footer-content">
        {/* Bloc Marque */}
        <div className="footer-section brand">
          <img src="/logo.jpg" alt="Logo TIKO" className="footer-logo" />
          <h3>TIKO SA</h3>
          <p>Leader malgache de l'agro-alimentaire depuis 1968</p>
        </div>

        {/* Liens Rapides */}
        <div className="footer-section links">
          <h4>Liens Rapides</h4>
          <ul>
            <li>
              <a href="#accueil">Accueil</a>
            </li>
            <li>
              <a href="#apropos">À propos</a>
            </li>
            <li>
              <a href="#produits">Produits</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact Compact */}
        <div className="footer-section contact-info">
          <h4>Contact</h4>
          <ul>
            {contactInfo.map((info, i) => (
              <li key={i} className="info-item">
                <span className="info-icon">{info.icon}</span>
                <span>{info.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Réseaux Sociaux */}
        <div className="footer-section social">
          <h4>Suivez-nous</h4>
          <div className="social-links">
            <a href="#" className="social-link">
              Facebook
            </a>
            <a href="#" className="social-link">
              Instagram
            </a>
            <a href="#" className="social-link">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 TIKO SA — Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default Footer;
