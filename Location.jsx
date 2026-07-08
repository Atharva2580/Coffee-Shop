function Location() {
  return (
    <section id="location" className="section">
      <div className="section-card">
        <h3 className="section-title">Visit Us</h3>
        <div className="info-grid">
          <div className="info-card">
            <strong>Address</strong>
            <p>123 Coffee Street, Downtown</p>
          </div>
          <div className="info-card">
            <strong>Hours</strong>
            <p>Open daily · 7:00 AM to 8:00 PM</p>
          </div>
          <div className="map-card">
            <strong>Map</strong>
            <div className="map-wrapper" style={{ marginTop: '8px' }}>
              <iframe
                title="Aroshi Cafe location"
                src="https://www.google.com/maps?q=Aroshi+Cafe+123+Coffee+Street+Downtown&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div style={{ marginTop: '8px', textAlign: 'right' }}>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Aroshi+Cafe+123+Coffee+Street+Downtown"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
