import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../assets/logo.png";
import bgImage from "../assets/bg.png";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:8080/forgot-password", {
        email: email.trim().toLowerCase(),
      });
      alert(response.data || "Reset link sent to your email");
    } catch (error) {
      alert(error.response?.data || "Unable to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <header style={styles.header}>
        <div style={styles.brand} onClick={() => navigate("/")}>
          <img src={logo} alt="BoxDelight" style={styles.logoIcon} />
          <span style={styles.logoText}>BoxDelight</span>
        </div>
      </header>

      <main style={styles.container}>
        <section style={styles.card}>
          <h1 style={styles.title}>Forgot Password</h1>
          <p style={styles.subtitle}>
            Enter your account email. We will send a reset link to that mail.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              style={styles.input}
              autoComplete="email"
            />
            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          <button style={styles.textBtn} onClick={() => navigate("/signin")}>
            Back to Sign In
          </button>
        </section>
      </main>
    </div>
  );
}

const styles = {
  header: {
    height: 84,
    display: "flex",
    alignItems: "center",
    padding: "0 48px",
    background: "#fff",
    borderBottom: "1px solid #e5e7eb",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
  },
  logoIcon: { width: 34, height: 34, objectFit: "contain" },
  logoText: {
    fontFamily: "Georgia, 'Times New Roman', serif",
    fontSize: 25,
    fontWeight: 700,
    letterSpacing: 0,
  },
  container: {
    minHeight: "calc(100vh - 84px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundImage: `url(${bgImage})`,
  },
  card: {
    width: "min(460px, 100%)",
    background: "#fff",
    borderRadius: 18,
    padding: 36,
    boxShadow: "0 14px 34px rgba(0,0,0,0.10)",
  },
  title: { margin: "0 0 10px", fontSize: 34 },
  subtitle: { margin: "0 0 22px", color: "#6b7280", lineHeight: 1.6 },
  input: {
    width: "100%",
    padding: "13px 14px",
    marginBottom: 16,
    border: "1px solid #ddd",
    borderRadius: 10,
    fontSize: 15,
  },
  button: {
    width: "100%",
    padding: "13px",
    border: 0,
    borderRadius: 10,
    background: "#f59e0b",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
  },
  textBtn: {
    width: "100%",
    marginTop: 14,
    border: 0,
    background: "transparent",
    color: "#d97706",
    fontWeight: 700,
    cursor: "pointer",
  },
};
