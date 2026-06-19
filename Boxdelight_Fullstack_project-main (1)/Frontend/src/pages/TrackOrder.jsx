import React from "react";
import { useLocation } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";

const TrackOrder = () => {
  const location = useLocation();
  const order = location.state?.order || {};
  const currentStep = getCurrentStep(order.paymentStatus);

  return (
    <>
      <ShopNavbar />

      <div style={styles.accountLayout}>
        <AccountDashboard />

        <main style={styles.container}>
          <h1 style={styles.title}>Track Your Order</h1>
          <p style={styles.subtitle}>
            Follow your order status from placed to delivered.
          </p>

          <div style={styles.card}>
            <TrackStep completed={currentStep >= 0} label="Order Placed" />
            <div style={styles.verticalLine} />
            <TrackStep completed={currentStep >= 1} label="Confirmed" />
            <div style={styles.verticalLine} />
            <TrackStep completed={currentStep >= 2} label="Shipped" />
            <div style={styles.verticalLine} />
            <TrackStep completed={currentStep >= 3} label="Out For Delivery" />
            <div style={styles.verticalLine} />
            <TrackStep completed={currentStep >= 4} label="Delivered" />
          </div>
        </main>
      </div>

      <UserFooter />
    </>
  );
};

const getCurrentStep = (status) => {
  const value = String(status || "").toUpperCase();

  if (value === "DELIVERED" || value === "COMPLETED") return 4;
  if (value === "OUT FOR DELIVERY" || value === "OUT_FOR_DELIVERY") return 3;
  if (value === "SHIPPED") return 2;
  if (value === "CONFIRMED" || value === "PROCESSING") return 1;
  if (value === "PAID" || value === "PENDING") return 0;

  return 0;
};

const TrackStep = ({ completed, label }) => {
  return (
    <div style={styles.stepRow}>
      <span style={completed ? styles.doneDot : styles.pendingDot}>
        {completed && <FaCheck />}
      </span>
      <span style={completed ? styles.stepActive : styles.stepPending}>
        {label}
      </span>
    </div>
  );
};

const styles = {
  accountLayout: {
    display: "flex",
    gap: "30px",
    padding: "40px",
    alignItems: "flex-start",
    background: "#f5f5f5",
    minHeight: "100vh"
  },

  container: {
    flex: 1,
    minWidth: 0
  },

  title: {
    fontSize: "46px",
    margin: "0 0 10px"
  },

  subtitle: {
    color: "#666",
    fontSize: "16px",
    margin: "0 0 35px"
  },

  card: {
    background: "#fff",
    padding: "56px 58px",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    minHeight: "470px",
    maxWidth: "760px"
  },

  stepRow: {
    display: "flex",
    alignItems: "center",
    gap: "18px"
  },

  doneDot: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "#f59e0b",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px"
  },

  pendingDot: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "#fff",
    border: "3px solid #d1d5db",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  verticalLine: {
    width: "3px",
    height: "66px",
    background: "#e5e7eb",
    marginLeft: "12px"
  },

  stepActive: {
    color: "#f59e0b",
    fontWeight: "700",
    fontSize: "24px"
  },

  stepPending: {
    color: "#777",
    fontWeight: "600",
    fontSize: "24px"
  }
};

export default TrackOrder;
