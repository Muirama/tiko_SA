function Products() {
  const products = [
    {
      icon: '🥛',
      title: 'Yaourts',
      description: 'Yaourts nature, aux fruits, brassés - Une variété de saveurs pour petits et grands'
    },
    {
      icon: '🧈',
      title: 'Beurre',
      description: 'Beurre doux et demi-sel, fabriqué avec du lait de qualité pour vos recettes'
    },
    {
      icon: '🧀',
      title: 'Fromages',
      description: 'Une sélection de fromages locaux et variés pour tous les moments'
    },
    {
      icon: '🥤',
      title: 'Boissons Lactées',
      description: 'Laits aromatisés et boissons lactées nutritives et délicieuses'
    },
    {
      icon: '🍮',
      title: 'Desserts',
      description: 'Crèmes desserts, flans et autres gourmandises lactées'
    },
    {
      icon: '🥗',
      title: 'Autres Produits',
      description: 'Une gamme complète de produits alimentaires de qualité'
    }
  ];

  return (
    <section id="produits" className="products">
      <div className="container">
        <h2 className="section-title">Nos Produits</h2>
        <p className="section-subtitle">
          Une gamme variée de produits laitiers et alimentaires pour tous les goûts
        </p>

        {/* Produit Vedette - Classiko */}
        <div className="featured-product">
          <div className="featured-content">
            <div className="featured-text">
              <span className="featured-badge">⭐ Produit Vedette</span>
              <h3>Classiko</h3>
              <p className="featured-description">
                Notre boisson lactée signature, appréciée par toute la famille malgache. 
                Classiko allie tradition et qualité pour vous offrir une expérience gustative unique.
              </p>
              <ul className="featured-benefits">
                <li>✓ Riche en calcium</li>
                <li>✓ Saveur authentique</li>
                <li>✓ 100% naturel</li>
              </ul>
            </div>
            <div className="featured-image">
              <img src="/classiko.jpg" alt="Classiko - Boisson lactée TIKO" className="product-featured-img" />
            </div>
          </div>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <div className="product-icon">{product.icon}</div>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
