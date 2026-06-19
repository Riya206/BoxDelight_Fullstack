import React from "react";
import { useNavigate } from "react-router-dom";

const GoogleUser = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
       {/* 🔙 BACK BUTTON */}
  <button style={styles.backBtn} onClick={() => navigate(-1)}>
    ←
  </button>
      <div style={styles.card}>
        <h2>Welcome 🎉</h2>
        <p>You are signed in with Google</p>

        <button
          style={styles.button}
          onClick={() => navigate("/products")}
        >
          Go to Products
        </button>
      </div>

    </div>
  );
};

const styles = {
 container: {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f5f5f5",
  position: "relative",   // 🔥 REQUIRED
},

  card: {
    width: "400px",
    padding: "40px",
    background: "#fff",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
backBtn: {
  position: "absolute",
  top: "20px",
  left: "20px",
  fontSize: "18px",
  background: "#fff",
  border: "1px solid #ddd",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
},
  button: {
    marginTop: "20px",
    padding: "12px",
    width: "100%",
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

export default GoogleUser;