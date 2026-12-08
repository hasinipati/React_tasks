import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>FoodieHub.</h2>
        <p>Your favourite food, delivered with love.</p>
      </div>

      <div>
        <h3>Quick Links</h3>
        <p>Home</p>
        <p>Menu</p>
        <p>Offers</p>
      </div>

      <div>
        <h3>Contact Us</h3>
        <p>Email: support@foodiehub.com</p>
        <p>Phone: +91 9876543210</p>
      </div>

      <div>
        <h3>Follow Us</h3>
        <p>Instagram | Facebook | Twitter</p>
      </div>

      <p className="copyright">
        © 2026 FoodieHub. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;