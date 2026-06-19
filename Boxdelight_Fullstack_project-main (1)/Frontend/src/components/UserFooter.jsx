import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt
} from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";

const UserFooter = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const linkStyle = (path) => ({
    ...styles.link,
    ...(isActive(path) ? styles.activeLink : {})
  });

  return (
    <footer style={styles.footer}>
      <div style={styles.topGrid}>
        <div>
          <h3 style={styles.heading}>Quick links</h3>
          <button
            style={linkStyle("/products")}
            onClick={() => navigate("/products")}
          >
            Home
          </button>
          <button
            style={linkStyle("/orders")}
            onClick={() => navigate("/orders")}
          >
            My Orders
          </button>
          <button
            style={linkStyle("/wishlist")}
            onClick={() => navigate("/wishlist")}
          >
            Wishlist
          </button>
        </div>

        <div>
          <h3 style={styles.heading}>Info</h3>
          <button
            style={linkStyle("/info/contact")}
            onClick={() => navigate("/info/contact")}
          >
            Contact us
          </button>
          <button
            style={linkStyle("/info/terms")}
            onClick={() => navigate("/info/terms")}
          >
            Terms of services
          </button>
          <button
            style={linkStyle("/info/shipping")}
            onClick={() => navigate("/info/shipping")}
          >
            Shipping policy
          </button>
          <button
            style={linkStyle("/info/privacy")}
            onClick={() => navigate("/info/privacy")}
          >
            Privacy Policy
          </button>
        </div>

        <div>
          <h3 style={styles.heading}>Our mission</h3>
          <p style={styles.mission}>
            We are passionate about helping you choose the right box for your
            routine, gifting needs, and self-care moments.
          </p>
        </div>
      </div>

      <div style={styles.footerBottom}>
        <div style={styles.contactBox}>
          <h3 style={styles.heading}>Contact Us</h3>
          <div style={styles.contactLine}>
            <FaEnvelope style={styles.contactIcon} />
            <a
              href="mailto:boxdelightcare@gmail.com"
              style={styles.contactLink}
            >
              boxdelightcare@gmail.com
            </a>
          </div>
          <div style={styles.contactLine}>
            <FaPhoneAlt style={styles.contactIcon} />
            <span>+91 9750355779</span>
          </div>
        </div>

        <div style={styles.copyright}>
          Copyright 2026, BoxDelight
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: "#fff",
    color: "#1f2937",
    padding: "34px 56px 24px",
    boxShadow: "0 -4px 18px rgba(0,0,0,0.04)"
  },

  topGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1.4fr",
    gap: "46px",
    marginBottom: "24px"
  },

  heading: {
    fontSize: "22px",
    margin: "0 0 16px",
    fontWeight: "700",
    color: "#111"
  },

  link: {
    display: "block",
    background: "transparent",
    border: "none",
    color: "#444",
    textTransform: "uppercase",
    letterSpacing: "0",
    fontSize: "15px",
    marginBottom: "11px",
    padding: "0 0 4px",
    cursor: "pointer",
    textAlign: "left",
    borderBottom: "1px solid transparent"
  },

  activeLink: {
    color: "#f59e0b",
    borderBottom: "1px solid #f59e0b",
    fontWeight: "700"
  },

  mission: {
    maxWidth: "470px",
    color: "#444",
    fontSize: "17px",
    lineHeight: 1.7,
    margin: 0
  },

  footerBottom: {
    borderTop: "1px solid #f3e5cf",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: "24px",
    paddingTop: "20px"
  },

  contactBox: {
    maxWidth: "420px"
  },

  contactLine: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#111",
    fontSize: "16px",
    marginBottom: "10px"
  },

  contactIcon: {
    color: "#f59e0b",
    fontSize: "18px"
  },

  contactLink: {
    color: "#111",
    textDecoration: "none"
  },

  copyright: {
    textAlign: "right",
    color: "#666",
    fontSize: "14px",
    whiteSpace: "nowrap"
  }
};

export default UserFooter;
