import React from "react";
import Navbar from "../components/Navbar";
import box1 from "../assets/box1.1.png";
import box2 from "../assets/box2.2.png";
import box3 from "../assets/box3.3.png";

const Boxes = () => {
    
  return (
    <>
      <Navbar />


      <div style={styles.container}>

        <h1 style={styles.title}>
          Choose Your <span style={{ color: "#f59e0b" }}>Perfect Box</span>
        </h1>

        <p style={styles.subtitle}>
          Explore our curated collection of subscription boxes.
        </p>

        <div style={styles.grid}>
          
          {/* CARD 1 */}
          <div style={styles.card}>
           <img src={box1} style={styles.image} alt="Beauty Box" />
            <h3>Beauty Essentials</h3>
            <p>Premium skincare, makeup, and beauty products from top luxury brands.</p>
          </div>

          {/* CARD 2 */}
          <div style={styles.card}>
            <img src={box2} style={styles.image} alt="Gourmet Box" />
            <h3>Gourmet Delights</h3>
            <p>Artisan snacks, fine chocolates, and gourmet treats from around the world.</p>
          </div>

          {/* CARD 3 */}
          <div style={styles.card}>
            <img src={box3} style={styles.image} alt="Wellness Box" />
            <h3>Wellness & Self-Care</h3>
            <p>Candles, aromatherapy, and self-care essentials for relaxation rituals.</p>
          </div>

        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },

  title: {
    fontSize: "40px",
  },

  subtitle: {
    color: "#666",
    marginBottom: "40px",
  },

  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
  },
topBar: {
  display: "flex",
  justifyContent: "flex-start",
  marginBottom: "20px",
},

backBtn: {
  fontSize: "20px",
  background: "none",
  border: "none",
  cursor: "pointer",
},
  card: {
    width: "300px",
    textAlign: "left",
  },

  image: {
    width: "100%",
    borderRadius: "15px",
  },
};

export default Boxes;