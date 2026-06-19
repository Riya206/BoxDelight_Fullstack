import React from "react";
import Navbar from "../components/Navbar";

const Reviews = () => {
  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.title}>
          Loved by <span style={{ color: "#f59e0b" }}>Thousands</span>
        </h1>

        <p style={styles.subtitle}>
          Join our community of happy subscribers who've discovered the joy of curated surprises.
        </p>

        <div style={styles.cards}>

          {/* CARD 1 */}
          <div style={styles.card}>
            <div style={styles.stars}>⭐⭐⭐⭐⭐</div>
            <p>
              “I've been subscribed for over a year now, and every box feels like Christmas morning!”
            </p>
            <h4>Sarah Mitchell</h4>
            <span>Beauty Box Subscriber</span>
          </div>

          {/* CARD 2 */}
          <div style={styles.card}>
            <div style={styles.stars}>⭐⭐⭐⭐⭐</div>
            <p>
              “The gourmet box has elevated my snacking game completely.”
            </p>
            <h4>James Chen</h4>
            <span>Gourmet Box Subscriber</span>
          </div>

          {/* CARD 3 */}
          <div style={styles.card}>
            <div style={styles.stars}>⭐⭐⭐⭐⭐</div>
            <p>
              “Self-care Sundays have never been better. Worth every penny!”
            </p>
            <h4>Emily Rodriguez</h4>
            <span>Wellness Box Subscriber</span>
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
    width: "300px",
    padding: "20px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
    textAlign: "left",
  },

  stars: {
    color: "#f59e0b",
    marginBottom: "10px",
  },
};

export default Reviews;