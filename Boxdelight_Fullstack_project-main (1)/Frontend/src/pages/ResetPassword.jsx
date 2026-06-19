import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import logo from "../assets/logo.png";
import bgImage from "../assets/bg.png";

const hashPassword = async (plainPassword) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plainPassword);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!token) {
      alert("Reset link is invalid");
      return;
    }

    if (!password || password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const encryptedPassword = await hashPassword(password);
      const response = await axios.post("http://localhost:8080/reset-password", {
        token,
        password: encryptedPassword,
      });

      alert(response.data || "Password reset successfully");
      navigate("/signin");
    } catch (error) {
      alert(error.response?.data || "Unable to reset password");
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
          <h1 style={styles.title}>Reset Password</h1>
          <p style={styles.subtitle}>Create a new password for your account.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="password"
              placeholder="New password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              style={styles.input}
              autoComplete="new-password"
            />
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              style={styles.input}
              autoComplete="new-password"
            />
            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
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
};
