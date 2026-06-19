import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.title}>
          Simple Transparent <span style={{ color: "#f59e0b" }}>Pricing</span>
        </h1>

        <p style={styles.subtitle}>
          Choose the plan that works best for you.
        </p>

        <div style={styles.cards}>

          {/* MONTHLY */}
          <div style={{...styles.card,border: "2px solid #f59e0b"}}>
            <h3>Monthly</h3>
            <p>₹3999/month</p>
            <ul>
              <li>🌟5-8 curated products</li>
              <li>🌟Free shipping</li>
              <li>🌟Cancel anytime</li>
              <li>🌟Member discounts</li>
            </ul>
            <button style={styles.btn} onClick={() => navigate("/products")}>Get Started</button>
          </div>

          {/* QUARTERLY (POPULAR) */}
          <div style={{ ...styles.card, border: "2px solid #f59e0b" }}>
            <h3>Quarterly ⭐</h3>
            <p>₹3599/month</p>
            <ul>
              <li>🌟5-8 curated products</li>
              <li>🌟Priority support</li>
              <li>🌟Exclusive items</li>
              <li>🌟Member Discounts</li>
              <li>🌟Early access to new boxes</li>
              <li>🌟Free bonus box</li>
            </ul>
            <button style={styles.primaryBtn} onClick={() => navigate("/products")}>Get Started</button>
          </div>

          {/* YEARLY */}
          <div style={{...styles.card,border: "2px solid #f59e0b"}}>
            <h3>Yearly</h3>
            <p>₹2999/month</p>
            <ul>
              <li>🌟Best value</li>
              <li>🌟Free bonus box</li>
              <li>🌟Member discounts</li>
              <li>🌟5-8 Curated Products</li>
              <li>🌟Member Discounts</li>
              <li>🌟Early access to new boxes</li>
              <li>🌟Free bonus box</li>

            </ul>
            <button style={styles.btn} onClick={() => navigate("/products")}>Get Started</button>
          </div>

        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    padding: "60px 20px",
    textAlign: "center",
  },

  title: {
    fontSize: "40px",
  },

  subtitle: {
    color: "#666",
    marginBottom: "40px",
  },

  cards: {    
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },

  card: {
    width: "280px",
    padding: "25px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
    textAlign: "left",
  },

btn: {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#f59e0b",
  color: "#fff",
  cursor: "pointer",
},

  primaryBtn: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#f59e0b",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Pricing;
