import React from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthPage =
    location.pathname.includes("signin") ||
    location.pathname.includes("signup");

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <div style={styles.logoContainer}>
          <button
            type="button"
            style={styles.brandButton}
            onClick={() => navigate("/")}
          >
            <img src={logo} alt="logo" style={styles.logoIcon} />
            <span style={styles.logoText}>BoxDelight</span>
          </button>
        </div>

        {!isAuthPage && (
          <ul style={styles.links}>
            <li>
              <Link to="/boxes" style={styles.link}>
                Boxes
              </Link>
            </li>
            <li>
              <Link to="/how-it-works" style={styles.link}>
                How it works
              </Link>
            </li>
            <li>
              <Link to="/pricing" style={styles.link}>
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/reviews" style={styles.link}>
                Reviews
              </Link>
            </li>
          </ul>
        )}

        {!isAuthPage && (
          <button style={styles.signin} onClick={() => navigate("/signup")}>
            SignUp
          </button>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    width: "100%",
    background: "#fff",
    borderBottom: "1px solid #eee",
  },

  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 40px",
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  brandButton: {
    border: "none",
    background: "transparent",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: 0,
    cursor: "pointer",
  },

  logoIcon: {
    width: "32px",
    height: "32px",
    objectFit: "contain",
  },

  logoText: {
    fontFamily: "Georgia, 'Times New Roman', serif",
    fontSize: "25px",
    fontWeight: "700",
    lineHeight: 1,
    letterSpacing: 0,
  },

  links: {
    display: "flex",
    gap: "30px",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },

  link: {
    textDecoration: "none",
    color: "black",
    fontWeight: "500",
  },

  signin: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Navbar;
