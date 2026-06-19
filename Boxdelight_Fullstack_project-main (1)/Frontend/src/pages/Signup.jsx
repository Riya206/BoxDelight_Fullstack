import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import bgImage from "../assets/bg.png";
export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const hashPassword = async (plainPassword) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(plainPassword);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  };

  const loginExistingAccount = async (normalizedEmail, plainPassword) => {
    const encryptedPassword = await hashPassword(plainPassword);
    const response = await axios.post("http://localhost:8080/login", {
      email: normalizedEmail,
      password: encryptedPassword,
    });
    const data = response.data;

    if (!data.token || !data.role) {
      alert(data.message || "This email already exists. Please sign in.");
      return false;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: data.name || name.trim() || localStorage.getItem(`registeredName:${normalizedEmail}`),
        email: normalizedEmail,
        role: data.role,
      })
    );

    if (data.role?.trim() === "ADMIN") {
      localStorage.setItem("adminLastLogin", new Date().toISOString());
      navigate("/admin-orders");
    } else if (data.role?.trim() === "MANAGER") {
      navigate("/manager");
    } else {
      navigate("/products");
    }

    return true;
  };

  const handleSignup = async (event) => {
    event?.preventDefault();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (normalizedEmail === "boxdelightcare@gmail.com") {
      if (trimmedName !== "Admin" || password !== "Admin123") {
        alert("Admin account requires name Admin and password Admin123");
        return;
      }

      localStorage.setItem("token", "local-admin-token");
      localStorage.setItem("role", "ADMIN");
      localStorage.setItem("adminLastLogin", new Date().toISOString());
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Admin",
          email: normalizedEmail,
          role: "ADMIN",
        })
      );
      navigate("/admin-orders");
      return;
    }

    if (normalizedEmail === "manager@boxdelight.com") {
      if (trimmedName !== "Riya Sharma" || password !== "Manager123") {
        alert("Manager account requires name Riya Sharma and password Manager123");
        return;
      }

      localStorage.setItem("token", "local-manager-token");
      localStorage.setItem("role", "MANAGER");
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Riya Sharma",
          email: normalizedEmail,
          role: "MANAGER",
        })
      );
      navigate("/manager");
      return;
    }

    const encryptedPassword = await hashPassword(password);

    const response = await axios.post(
      "http://localhost:8080/register",
      {
        name: trimmedName,
        email: normalizedEmail,
        password: encryptedPassword,
      }
    );

    alert(response.data);
    localStorage.setItem(
      `registeredName:${normalizedEmail}`,
      trimmedName
    );
    sessionStorage.setItem(
      "pendingSigninCredentials",
      JSON.stringify({
        email: normalizedEmail,
        password,
      })
    );

    navigate("/signin");

  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.response?.data ||
      "Signup Failed";

    if (String(message).toLowerCase().includes("email already")) {
      const normalizedEmail = email.trim().toLowerCase();

      try {
        const loggedIn = await loginExistingAccount(normalizedEmail, password);

        if (loggedIn) {
          return;
        }
      } catch (loginError) {
        alert(
          loginError.response?.data?.message ||
          "This email already exists. Please sign in with the correct password."
        );
        return;
      }
    }

    alert(message);
  }
};

  return (
    <div>
      {/* 🔝 HEADER */}
      <div style={styles.header}>
        <div style={styles.left}>
          <button style={styles.backBtn} onClick={() => navigate("/")}>
            ←
          </button>
         <img src={logo} alt="logo" style={styles.logoIcon} />
                     <span style={styles.logoText}>BoxDelight</span>
                   
        </div>

       
      </div>

      {/* 🧾 SIGNUP CARD */}
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Create Account</h2>

          <form style={styles.form} onSubmit={handleSignup}>
            <input
              id="signup-name"
              name="name"
              type="text"
              placeholder="Full Name"
              style={styles.input}
              value={name}
              autoComplete="name"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              id="signup-email"
              name="email"
              type="email"
              placeholder="Email Address"
              style={styles.input}
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              id="signup-password"
              name="password"
              type="password"
              placeholder="Password"
              style={styles.input}
              value={password}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" style={styles.button}>
              Create Account
            </button>
          </form>

          <p style={styles.termsText}>
            By creating an account, you agree to our{" "}
            <span style={styles.termsLink} onClick={() => navigate("/terms")}>
              Terms and Conditions
            </span>
            .
          </p>

          {/* SIGNIN LINK */}
          <p style={styles.signup}>
            Already have an account?{" "}
            <span style={styles.link} onClick={() => navigate("/signin")}>
              Sign In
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

  nav: {
    display: "flex",
    gap: "20px",
    cursor: "pointer",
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

  signup: {
    fontSize: "14px",
  },

  link: {
    color: "#f59e0b",
    cursor: "pointer",
    fontWeight: "500",
  },
  logoContainer: {
  display: "flex",
  alignItems: "center",   // 🔥 aligns vertically
  gap: "10px",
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
