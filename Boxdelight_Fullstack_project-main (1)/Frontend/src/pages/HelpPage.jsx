import React from "react";
import { useNavigate } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";

const HelpPage = () => {
  const navigate = useNavigate();

  return (

    <div style={styles.page}>

      <ShopNavbar />

      <div style={styles.accountLayout}>

        <AccountDashboard />

        <div style={styles.container}>

        <h1 style={styles.title}>
          Need Help?
        </h1>

        <p style={styles.subtitle}>
          We're here to help you with
          your subscriptions, orders
          and deliveries.
        </p>

        <div style={styles.grid}>

          <button
            type="button"
            style={styles.card}
            onClick={() => navigate("/subscription-schedule")}
          >

            <h2 style={styles.cardTitle}>
              Subscription Support
            </h2>

            <p style={styles.text}>
              Manage, pause or cancel
              your subscription easily.
            </p>

          </button>

          <button
            type="button"
            style={styles.card}
            onClick={() => navigate("/info/contact")}
          >

            <h2 style={styles.cardTitle}>
              Delivery Issues
            </h2>

            <p style={styles.text}>
              Facing delivery delay or
              wrong address problems?
            </p>

          </button>

        </div>

        <div style={styles.contactBox}>

          <h2 style={styles.contactTitle}>
            Contact Us
          </h2>

          <p style={styles.contactText}>
            Email:{" "}
            <a
              href="mailto:boxdelightcare@gmail.com"
              style={styles.emailLink}
            >
              boxdelightcare@gmail.com
            </a>
          </p>

          <p style={styles.contactText}>
            Phone: +91 9750355779
          </p>

        </div>

        </div>

      </div>

      <UserFooter />

    </div>
  );
};

export default HelpPage;

const styles = {

  page: {
    minHeight: "100vh",
    background: "#f5f5f5"
  },

  container: {
    flex: 1
  },

  accountLayout: {
    display: "flex",
    gap: "30px",
    padding: "40px",
    alignItems: "flex-start"
  },

  title: {
    fontSize: "46px",
    marginBottom: "10px"
  },

  subtitle: {
    color: "#666",
    fontSize: "16px",
    marginBottom: "40px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "24px",
    marginBottom: "40px"
  },

  card: {
    background: "#fff",
    borderRadius: "24px",
    padding: "30px",
    border: "none",
    textAlign: "left",
    fontFamily: "inherit",
    cursor: "pointer",
    minHeight: "166px"
  },

  cardTitle: {
    fontSize: "24px",
    marginBottom: "14px"
  },

  text: {
    color: "#666",
    lineHeight: "1.7"
  },

  contactBox: {
    background: "#fff",
    borderRadius: "24px",
    padding: "35px"
  },

  contactTitle: {
    fontSize: "30px",
    marginBottom: "18px"
  },

  contactText: {
    fontSize: "16px",
    marginBottom: "12px"
  },

  emailLink: {
    color: "#f59e0b",
    textDecoration: "none",
    fontWeight: "600"
  }
};
