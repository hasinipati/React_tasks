import React from "react";
import "./Offers.css";

function Offers() {
  return (
    <section className="offers">
      <div>
        <h2>Special Offer!</h2>
        <h1>20% OFF</h1>
        <p>Enjoy delicious meals with exciting discounts.</p>
        <button>Order Now</button>
      </div>

      <div className="offer-emoji">🍔</div>
    </section>
  );
}

export default Offers;