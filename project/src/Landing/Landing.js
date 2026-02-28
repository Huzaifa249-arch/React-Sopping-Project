import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopEase</h1>
          <p>Your one-stop store for electronics, gadgets, and more!</p>
          <button className="shop-now-btn" onClick={() => navigate("/electronics")}>
            Shop Now
          </button>
        </div>
      </section>
      <section className="why-us">
        <h2>Why Shop With Us?</h2>
        <div className="features">
          <div className="feature-card">
            <h3>Fast Delivery</h3>
            <p>Get your products delivered at your doorstep quickly and safely.</p>
          </div>
          <div className="feature-card">
            <h3>Best Prices</h3>
            <p>We offer competitive prices on all our products with exciting discounts.</p>
          </div>
          <div className="feature-card">
            <h3>Secure Payments</h3>
            <p>All transactions are secured and encrypted for a safe shopping experience.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;