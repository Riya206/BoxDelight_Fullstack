import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function TermsPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          Back
        </button>
        <div style={styles.brand} onClick={() => navigate("/")}>
          <img src={logo} alt="BoxDelight" style={styles.logo} />
          <span style={styles.brandText}>BoxDelight</span>
        </div>
      </header>

      <main style={styles.wrap}>
        <section style={styles.card}>
          <p style={styles.kicker}>BoxDelight Policy</p>
          <h1 style={styles.title}>Terms and Conditions</h1>
          <p style={styles.lead}>
            These terms explain how BoxDelight accounts, subscriptions, orders,
            payments, delivery, and support are handled.
          </p>

          <div style={styles.grid}>
            <TermBlock
              title="Account Use"
              text="You are responsible for keeping your account details correct and your password private. Orders and subscriptions created from your account are treated as your activity."
            />
            <TermBlock
              title="Orders and Subscriptions"
              text="Products, box contents, delivery dates, and prices are shown before checkout. Subscription plans renew based on the selected billing cycle until cancelled."
            />
            <TermBlock
              title="Payments"
              text="Payments are processed through the configured payment gateway. BoxDelight confirms an order only after successful payment or valid checkout completion."
            />
            <TermBlock
              title="Delivery"
              text="Delivery depends on the address provided by the user. Please keep your address and phone number accurate before placing an order."
            />
            <TermBlock
              title="Cancellations"
              text="Orders and subscriptions can be cancelled only through the available account controls and according to the current order status."
            />
            <TermBlock
              title="Support"
              text="For questions about orders, delivery, subscriptions, or account access, contact BoxDelight support at boxdelightcare@gmail.com."
            />
          </div>
        </section>
      </main>
    </div>
  );
}

function TermBlock({ title, text }) {
  return (
    <article style={styles.block}>
      <h2 style={styles.blockTitle}>{title}</h2>
      <p style={styles.blockText}>{text}</p>
    </article>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f3f3f3",
    color: "#111827",
  },
  header: {
    height: 92,
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "0 48px",
    background: "#fff",
    borderBottom: "1px solid #e5e7eb",
  },
  backBtn: {
    border: "1px solid #e5e7eb",
    background: "#fff",
    borderRadius: 8,
    padding: "10px 14px",
    cursor: "pointer",
    fontWeight: 700,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
  },
  logo: { width: 32, height: 32, objectFit: "contain" },
  brandText: { fontSize: 28, fontWeight: 800 },
  wrap: {
    maxWidth: 1040,
    margin: "0 auto",
    padding: "42px 20px",
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 36,
    boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
  },
  kicker: {
    margin: 0,
    color: "#d97706",
    fontWeight: 800,
    textTransform: "uppercase",
    fontSize: 13,
  },
  title: {
    margin: "10px 0",
    fontSize: 42,
  },
  lead: {
    margin: "0 0 28px",
    color: "#4b5563",
    lineHeight: 1.7,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 16,
  },
  block: {
    border: "1px solid #fde3b3",
    background: "#fffaf2",
    borderRadius: 10,
    padding: 18,
  },
  blockTitle: {
    margin: "0 0 8px",
    fontSize: 20,
  },
  blockText: {
    margin: 0,
    color: "#4b5563",
    lineHeight: 1.6,
  },
};
