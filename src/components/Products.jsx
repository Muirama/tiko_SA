import '../styles/Products.css';

function Products() {
  const products = [
    {
      icon: "🥛",
      title: "Yaourts",
      description:
        "Nature, fruits, brassés — Une variété de saveurs pour petits et grands",
    },
    {
      icon: "🧈",
      title: "Beurre",
      description:
        "Beurre doux et demi-sel, fabriqué avec du lait pur et frais",
    },
    {
      icon: "🧀",
      title: "Fromages",
      description:
        "Une sélection de fromages locaux et variés pour tous les moments",
    },
    {
      icon: "🥤",
      title: "Boissons Lactées",
      description:
        "Laits aromatisés et boissons lactées nutritives et savoureuses",
    },
    {
      icon: "🍮",
      title: "Desserts",
      description: "Crèmes desserts, flans et gourmandises douces",
    },
    {
      icon: "🥗",
      title: "Autres Produits",
      description: "Une gamme complète de produits alimentaires de qualité",
    },
  ];

  return (
    <section id="produits" className="products">
      <div className="container">
        <h2 className="section-title">Nos Produits</h2>
        <p className="section-subtitle">
          Une gamme variée de produits laitiers et alimentaires pour tous les
          goûts
        </p>

        <div className="featured-product">
          <div className="featured-content">
            <div className="featured-text">
              <span className="featured-badge">⭐ Produit Vedette</span>
              <h3>Classiko</h3>
              <p className="featured-description">
                Notre boisson lactée signature, appréciée par toute la famille
                malgache.
              </p>
              <ul className="featured-benefits">
                <li>✓ Riche en calcium</li>
                <li>✓ Saveur authentique</li>
                <li>✓ 100% naturel</li>
              </ul>
            </div>
            <div className="featured-image">
              <img
                src="/classiko.jpg"
                alt="Classiko - Boisson lactée TIKO"
                className="product-featured-img"
              />
            </div>
          </div>
        </div>

        <div className="products-grid">
          {products.map((p, i) => (
            <div key={i} className="product-card">
              <div className="product-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
