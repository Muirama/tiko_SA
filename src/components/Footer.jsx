function Footer() {
  const contactInfo = [
    { icon: "📍", title: "Adresse", details: ["Antsirabe, Madagascar"] },
    { icon: "📞", title: "Téléphone", details: ["+261 20 XX XXX XX"] },
    { icon: "✉️", title: "Email", details: ["contact@tiko.mg"] },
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

        {/* Bloc Liens Rapides */}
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

        {/* Bloc Contact */}
        <div className="footer-section contact-info">
          <h4>Contact</h4>
          {contactInfo.map((info, i) => (
            <div key={i} className="info-item">
              <div className="info-icon">{info.icon}</div>
              <div>
                <h5>{info.title}</h5>
                {info.details.map((d, j) => (
                  <p key={j}>{d}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bloc Réseaux Sociaux */}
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
