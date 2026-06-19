import React from "react";
import ManagerOperationsLayout, { managerPanelStyles as panel } from "../components/ManagerOperationsLayout";

const getManagerProfile = () => {
  const fallback = {
    name: "Riya Sharma",
    email: "manager@boxdelight.com",
    phone: "+91 9876543211",
    role: "Order & Delivery Manager",
    department: "Customer Operations",
    location: "Chennai, Tamil Nadu",
  };

  try {
    const directProfile = localStorage.getItem("managerProfile");
    if (directProfile) {
      return { ...fallback, ...JSON.parse(directProfile) };
    }

    const managers = JSON.parse(localStorage.getItem("adminManagers") || "[]");
    if (Array.isArray(managers) && managers[0]) {
      return { ...fallback, ...managers[0] };
    }
  } catch {
    return fallback;
  }

  return fallback;
};

const ManagerProfile = () => {
  const manager = getManagerProfile();
  const initial = manager.name?.trim()?.charAt(0)?.toUpperCase() || "R";

  return (
    <ManagerOperationsLayout active="Profile" title="Manager Profile" subtitle="Account details for daily operations.">
      <div style={styles.wrap}>
        <section style={styles.profileBox}>
          <div style={styles.avatar}>{initial}</div>
          <div style={styles.line}>Name: {manager.name}</div>
          <div style={styles.line}>Email: {manager.email}</div>
          <div style={styles.line}>Phone No: {manager.phone}</div>
          <button style={styles.editButton} disabled>Edit Profile</button>
        </section>
      </div>
    </ManagerOperationsLayout>
  );
};

const styles = {
  wrap: { width: "min(760px, 100%)", margin: "0 auto", display: "grid", gap: 18 },
  profileBox: { ...panel.card, padding: 34, textAlign: "center" },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: "50%",
    margin: "0 auto 28px",
    background: "#f59e0b",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 40,
    fontWeight: 800,
  },
  line: {
    width: "min(430px, 100%)",
    margin: "0 auto 14px",
    padding: "14px 16px",
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    background: "#f8f9fa",
    textAlign: "left",
  },
  editButton: {
    ...panel.button,
    width: "min(430px, 100%)",
    marginTop: 8,
    opacity: 0.85,
    cursor: "not-allowed"
  },
};

export default ManagerProfile;
