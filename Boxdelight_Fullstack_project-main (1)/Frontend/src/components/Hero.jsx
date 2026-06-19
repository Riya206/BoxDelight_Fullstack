import React from "react";
import heroImg from "../assets/hero.png";
import { useNavigate } from "react-router-dom";
const Hero = () => {
  const navigate = useNavigate();
  return (
    <section style={styles.hero}>
      
      <div style={styles.content}>
        
        {/* LEFT */}
        <div style={styles.left}>
          <span style={styles.badge}>✨ Curated just for you</span>

          <h1 style={styles.title}>
            Discover Joy,<br />
            <span style={{ color: "#f59e0b" }}>Delivered Monthly</span>
          </h1>

          <p style={styles.text}>
            Unlock a world of premium products curated by experts.
            From beauty to gourmet treats, find your perfect subscription box.
          </p>

          <div style={styles.buttons}>
            <button style={styles.primary} onClick={() => navigate("/signup")}>Start your journey →</button>
          <button
  onClick={() => navigate("/products")}
  style={{
    padding: "14px 28px",
    borderRadius: "14px",
    border: "1px solid #ccc",
    background: "#fff",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "600"
  }}
>
  Explore Boxes
</button>
          </div>

          <div style={styles.stats}>
            <div>
              <h2>50k+</h2>
              <p>Happy Subscribers</p>
            </div>
            <div>
              <h2>100+</h2>
              <p>Premium Brands</p>
            </div>
            <div>
              <h2>4.9★</h2>
              <p>Customer Rating</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.right}>
          <img
  src={heroImg}
  alt="box"
  style={{
    width: "100%",
    maxWidth: "500px",
    borderRadius: "20px",
    objectFit: "cover"
  }}
/>
        </div>

      </div>

    </section>
  );
};

const styles = {
 hero: {
  width: "100vw",          // 🔥 full screen width
  minHeight: "calc(100vh - 80px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f9f9f9",
},

  content: {
  width: "100%",
  maxWidth: "1200px",
  margin: "0 auto",   // 🔥 center properly
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "40px 20px",
},

  left: {
    flex: 1,
  },

  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },

  image: {
    width: "100%",
    maxWidth: "500px",
    borderRadius: "20px",
  },

  badge: {
    background: "#fde68a",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
  },

  title: {
    fontSize: "48px",
    margin: "20px 0",
  },

  text: {
    color: "#555",
    maxWidth: "500px",
  },

  buttons: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  },

  primary: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "12px 22px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  secondary: {
    border: "2px solid #f59e0b",   // 🔥 strong border
  padding: "12px 22px",
  borderRadius: "8px",
  background: "#ffffff",         // white background
  color: "#f59e0b",              // 🔥 orange text (visible)
  fontWeight: "600",
  cursor: "pointer",
  },

  stats: {
    display: "flex",
    gap: "50px",
    marginTop: "40px",
  },
};

export default Hero;
