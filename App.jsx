import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Location from "./components/Location";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";
import espressoImg from "./img2.png";
import latteImg from "./assets/img1.webp";
import coldBrewImg from "./img3.jpeg";
import mochaImg from "./img4.jpeg";
import "./App.css";

const coffees = [
  {
    name: "Espresso",
    price: 3.5,
    image: espressoImg,
    description: "Bold and rich, served in a small shot."
  },
  {
    name: "Latte",
    price: 4.8,
    image: latteImg,
    description: "Smooth espresso with steamed milk."
  },
  {
    name: "Cold Brew",
    price: 4.2,
    image: coldBrewImg,
    description: "Slow-brewed and refreshing."
  },
  {
    name: "Mocha",
    price: 5.1,
    image: mochaImg,
    description: "Chocolatey sweetness with espresso depth."
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (coffee) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.name === coffee.name);
      if (existing) {
        return prev.map((item) =>
          item.name === coffee.name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...coffee, quantity: 1 }];
    });
    setMessage("");
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      setMessage("Add a coffee to create your bill.");
      return;
    }

    setMessage(`Order placed! Total: $${total.toFixed(2)}`);
    setCart([]);
  };

  return (
    <div className="app-shell">
      <Navbar />
      <Hero />
      <Menu coffees={coffees} onAddToCart={addToCart} />
      <section className="section">
        <div className="section-card order-card">
          <h3 className="section-title">Your Bill</h3>
          {cart.length === 0 ? (
            <p className="empty-bill">No coffees added yet.</p>
          ) : (
            <ul className="bill-list">
              {cart.map((item) => (
                <li key={item.name}>
                  <span>{item.quantity}x {item.name}</span>
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </li>
              ))}
            </ul>
          )}
          <div className="bill-footer">
            <div>
              <strong>Total:</strong> ${total.toFixed(2)}
            </div>
            <button className="order-btn" onClick={placeOrder}>
              Place Order
            </button>
          </div>
          {message && <p className="order-message">{message}</p>}
        </div>
      </section>
      <Location />
      <Feedback />
      <Footer />
    </div>
  );
}

export default App;
