function Menu({ coffees, onAddToCart }) {
  return (
    <section id="menu" className="section">
      <div className="section-card">
        <h3 className="section-title">Our Coffee Menu</h3>
        <div className="menu-grid">
          {coffees.map((coffee) => (
            <article className="menu-card" key={coffee.name}>
              <img src={coffee.image} alt={coffee.name} className="menu-image" />
              <div className="menu-content">
                <div className="menu-row">
                  <h4>{coffee.name}</h4>
                  <span className="menu-price">${coffee.price.toFixed(2)}</span>
                </div>
                <p>{coffee.description}</p>
                <button className="add-btn" onClick={() => onAddToCart(coffee)}>
                  Add to Bill
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
