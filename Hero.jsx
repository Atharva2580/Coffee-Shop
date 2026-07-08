function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <h1>Fresh coffee, warm smiles.</h1>
        <p>Welcome to Aroshi Cafe, where every cup is crafted with comfort and care.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#menu">View Menu</a>
          <a className="btn btn-secondary" href="#location">Visit Us</a>
        </div>
      </div>
      <div className="hero-card">
        <h3>Today’s Special</h3>
        <p>Honey cinnamon latte with house-made pastries.</p>
      </div>
    </section>
  );
}

export default Hero;
