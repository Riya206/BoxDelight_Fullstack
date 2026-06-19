import React from "react";
import Navbar from "../components/Navbar";

const HowItWorks = () => {
  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.title}>
          How It <span style={{ color: "#f59e0b" }}>Works</span>
        </h1>

        <p style={styles.subtitle}>
          Getting started is simple. Four easy steps to bring curated joy to your life.
        </p>

        <div style={styles.steps}>

          {/* STEP 1 */}
          <div style={styles.card}>
            <div style={styles.icon}>📦</div>
            <h3>Choose Your Box</h3>
            <p>Browse our collection and select the subscription box that matches your interests and lifestyle.</p>
          </div>

          {/* STEP 2 */}
          <div style={styles.card}>
            <div style={styles.icon}>💳</div>
            <h3>Subscribe & Save</h3>
            <p>Pick your plan-monthly, quarterly, or yearly. The longer you commit, the more you save.</p>
          </div>

          {/* STEP 3 */}
          <div style={styles.card}>
            <div style={styles.icon}>🚚</div>
            <h3>We Ship to You</h3>
            <p>Sit back and relax. Your curated box will arrive at your doorstep each month.</p>
          </div>

          {/* STEP 4 */}
          <div style={styles.card}>
            <div style={styles.icon}>🎁</div>
            <h3>Unbox Joy</h3>
            <p>Experience the thrill of discovering 5-8 premium products worth up to 3x your subscription.</p>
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

  steps: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },

  card: {
    width: "220px",
    padding: "20px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
  },

  icon: {
    fontSize: "30px",
    marginBottom: "10px",
  },
};

export default HowItWorks;