import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../assets/logo.png";
import bgImage from "../assets/bg.png";

const getPendingSigninCredentials = () => {
  try {
    return JSON.parse(sessionStorage.getItem("pendingSigninCredentials")) || {};
  } catch {
    return {};
  }
};

export default function Signin() {
  const navigate = useNavigate();
  const pendingCredentials = getPendingSigninCredentials();

  const [email, setEmail] = useState(pendingCredentials.email || "");
  const [password, setPassword] = useState(pendingCredentials.password || "");

  const hashPassword = async (plainPassword) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(plainPassword);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  };

  const markLoginActivity = (userEmail, roleValue) => {
    const emailKey = String(userEmail || "").trim().toLowerCase();
    const now = new Date().toISOString();

    if (emailKey) {
      localStorage.setItem(`lastLogin:${emailKey}`, now);
      localStorage.setItem(`lastActive:${emailKey}`, now);
      localStorage.setItem(`activityStatus:${emailKey}`, "active");
    }

    if (roleValue === "ADMIN") {
      localStorage.setItem("adminLastLogin", now);
    }

    if (roleValue === "MANAGER") {
      localStorage.setItem("managerLastLogin", now);
    }

    return now;
  };

  const handleLogin = async (event) => {
    event?.preventDefault();

    try {
      const normalizedEmail = email.trim().toLowerCase();

      if (normalizedEmail === "boxdelightcare@gmail.com") {
        if (password !== "Admin123") {
          alert("Invalid admin credentials");
          return;
        }

        localStorage.setItem("token", "local-admin-token");
        localStorage.setItem("role", "ADMIN");
        markLoginActivity(normalizedEmail, "ADMIN");
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: "Divya Malik",
            email: normalizedEmail,
            role: "ADMIN",
          })
        );
        alert("Welcome Admin!");
        sessionStorage.removeItem("pendingSigninCredentials");
        navigate("/admin-orders");
        return;
      }

      if (normalizedEmail === "manager@boxdelight.com") {
        if (password !== "Manager123") {
          alert("Invalid manager credentials");
          return;
        }

        localStorage.setItem("token", "local-manager-token");
        localStorage.setItem("role", "MANAGER");
        markLoginActivity(normalizedEmail, "MANAGER");
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: "Riya Sharma",
            email: normalizedEmail,
            role: "MANAGER",
          })
        );
        alert("Welcome Manager!");
        sessionStorage.removeItem("pendingSigninCredentials");
        navigate("/manager");
        return;
      }

      const encryptedPassword = await hashPassword(password);

      const response = await axios.post("http://localhost:8080/login", {
        email: normalizedEmail,
        password: encryptedPassword,
      });

      const data = response.data;

      if (!data.token || !data.role) {
        alert(data.message || "Invalid Credentials");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      markLoginActivity(normalizedEmail, data.role?.trim());
      sessionStorage.removeItem("pendingSigninCredentials");

      localStorage.setItem(
        "user",
        JSON.stringify({
          name:
            data.name ||
            localStorage.getItem(
              `registeredName:${normalizedEmail}`
            ),
          email: normalizedEmail,
          role: data.role,
        })
      );

     console.log("FULL RESPONSE:", data);
console.log("ROLE:", data.role);

      if (data.role?.trim() === "USER") {
        alert("User Logged In Successfully");
        navigate("/products");
      } else if (data.role?.trim() === "ADMIN") {
        alert("Welcome Admin!");
        navigate("/admin-orders");
      } else if (data.role?.trim() === "MANAGER") {
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: data.name || "Riya Sharma",
            email: normalizedEmail,
            role: "MANAGER",
          })
        );
        alert("Welcome Manager!");
        navigate("/manager");
      } else {
        console.log("ROLE FROM BACKEND:", data.role);
        alert("Invalid Role");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Invalid Credentials");
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <div style={styles.left}>
          <button style={styles.backBtn} onClick={() => navigate("/")}>
            ←
          </button>
          <img src={logo} alt="logo" style={styles.logoIcon} />
          <span style={styles.logoText}>BoxDelight</span>
        </div>
      </div>

      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Sign In</h2>

          <form style={styles.form} onSubmit={handleLogin}>
            <input
              id="signin-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              style={styles.input}
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              id="signin-password"
              name="password"
              type="password"
              placeholder="Enter your password"
              style={styles.input}
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" style={styles.button}>
              Sign In
            </button>
          </form>

          <div style={styles.accountLinks}>
            <span style={styles.link} onClick={() => navigate("/forgot-password")}>
              Forgot password?
            </span>
          </div>

          <p style={styles.termsText}>
            By logging in, you agree to our{" "}
            <span style={styles.termsLink} onClick={() => navigate("/terms")}>
              Terms and Conditions
            </span>
            .
          </p>

          <p style={styles.signup}>
            Don’t have an account?{" "}
            <span style={styles.link} onClick={() => navigate("/signup")}>
              Create one
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    borderBottom: "1px solid #eee",
    alignItems: "center",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  backBtn: {
    padding: "5px 10px",
    cursor: "pointer",
  },

  container: {
    height: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: `url(${bgImage})`,
  },

  card: {
    width: "500px",
    padding: "40px",
    borderRadius: "20px",
    background: "#fff",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
  },

  form: {
    width: "100%",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    marginBottom: "20px",
    cursor: "pointer",
  },

  accountLinks: {
    display: "flex",
    justifyContent: "center",
    margin: "-4px 0 16px",
    fontSize: "14px",
  },

  signup: {
    fontSize: "14px",
  },

  link: {
    color: "#f59e0b",
    cursor: "pointer",
    fontWeight: "500",
  },

  termsText: {
    color: "#777",
    fontSize: "13px",
    lineHeight: "1.6",
    margin: "0 0 18px",
  },

  termsLink: {
    color: "#d97706",
    cursor: "pointer",
    fontWeight: "700",
    textDecoration: "underline",
  },

  logoIcon: {
    height: "35px",
  },

  logoText: {
    fontFamily: "Georgia, 'Times New Roman', serif",
    fontSize: "25px",
    fontWeight: "700",
    letterSpacing: 0,
  },
};
