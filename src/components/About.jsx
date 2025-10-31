import '../styles/About.css';

function About() {
  return (
    <section id="apropos" className="about">
      <div className="container">
        <h2 className="section-title">
          À propos de <span>TIKO</span>
        </h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Notre Histoire</h3>
            <p>
              Fondée en 1968, TIKO SA est une entreprise malgache pionnière dans
              le secteur agro-alimentaire. Depuis plus de 50 ans, nous nous
              engageons à fournir des produits laitiers et alimentaires de haute
              qualité aux familles malgaches.
            </p>
            <h3>Notre Mission</h3>
            <p>
              Offrir des produits nutritifs, sains et savoureux, tout en
              soutenant les producteurs locaux et en contribuant au
              développement de l'agriculture malgache.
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
            <img src="/tiko_qg.jpg" alt="Siège TIKO SA" className="about-img" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
