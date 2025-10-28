function Contact() {
  const contactInfo = [
    {
      icon: '📍',
      title: 'Adresse',
      details: ['Antsirabe, Madagascar']
    },
    {
      icon: '📞',
      title: 'Téléphone',
      details: ['+261 20 XX XXX XX']
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['contact@tiko.mg']
    },
    {
      icon: '🕒',
      title: 'Horaires',
      details: ['Lundi - Vendredi: 8h - 17h', 'Samedi: 8h - 12h']
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Nous Contacter</h2>
        <div className="contact-content">
          <div className="contact-info">
            {contactInfo.map((info, index) => (
              <div key={index} className="info-item">
                <div className="info-icon">{info.icon}</div>
                <div>
                  <h4>{info.title}</h4>
                  {info.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
