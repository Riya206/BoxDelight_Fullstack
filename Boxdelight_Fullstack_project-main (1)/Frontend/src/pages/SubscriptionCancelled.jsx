import React from "react";
import { useNavigate } from "react-router-dom";

const SubscriptionCancelled = () => {

  const navigate = useNavigate();

  return (

    <div style={styles.page}>

      <div style={styles.card}>

        <div style={styles.icon}>
          ✓
        </div>

        <h1 style={styles.title}>
          Subscription Cancelled
        </h1>

        <p style={styles.subtitle}>
          Your subscription has been cancelled successfully.
        </p>

        <button
          style={styles.btn}
          onClick={() => navigate("/products")}
        >
          Back to Home
        </button>

      </div>

    </div>
  );
};

export default SubscriptionCancelled;

const styles = {

  page: {
    background: "#faf7f5",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  card: {
    background: "white",
    padding: "50px",
    borderRadius: "20px",
    textAlign: "center",
    width: "500px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },

  icon: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    background: "#f59e0b",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "auto",
    fontSize: "42px",
    color: "white",
    marginBottom: "25px"
  },

  title: {
    fontSize: "42px",
    marginBottom: "15px"
  },

  subtitle: {
    color: "#666",
    marginBottom: "30px"
  },

  btn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "15px 30px",
    borderRadius: "12px",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "16px"
  }
};