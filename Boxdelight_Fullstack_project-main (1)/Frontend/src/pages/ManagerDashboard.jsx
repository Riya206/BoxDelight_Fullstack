import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBoxOpen, FaCalendarAlt, FaHeadset, FaTruck, FaUsers } from "react-icons/fa";
import ManagerOperationsLayout, { managerPanelStyles as panel } from "../components/ManagerOperationsLayout";

const formatStoredLogin = (value) => {
  if (!value) return "Just now";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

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

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [activeCard, setActiveCard] = useState("");
  const [blinkCard, setBlinkCard] = useState("");
  const lastLogin = formatStoredLogin(localStorage.getItem("managerLastLogin"));
  const manager = getManagerProfile();
  const initial = manager.name?.trim()?.charAt(0)?.toUpperCase() || "R";

  const actions = [
    {
      icon: FaBoxOpen,
      title: "Update Order Status",
      body: "Confirm, ship, deliver, or cancel customer orders.",
      path: "/manager-orders",
    },
    {
      icon: FaTruck,
      title: "Track Deliveries",
      body: "Check active delivery progress and pending shipments.",
      path: "/manager-deliveries",
    },
    {
      icon: FaHeadset,
      title: "Customer Queries",
      body: "Review customer complaints and support requests.",
      path: "/manager-support",
    },
    {
      icon: FaUsers,
      title: "Customer Details",
      body: "View customer order history needed for support work.",
      path: "/manager-customers",
    },
    {
      icon: FaCalendarAlt,
      title: "Delivery Schedule",
      body: "Manage upcoming deliveries and follow-ups.",
      path: "/manager-schedule",
    },
  ];

  const getActionCardStyle = (title) => ({
    ...styles.actionCard,
    ...(activeCard === title || blinkCard === title ? styles.orangeBlinkCard : {})
  });

  const openAction = (title, path) => {
    setBlinkCard(title);
    setTimeout(() => {
      setBlinkCard("");
      navigate(path);
    }, 140);
  };

  return (
    <ManagerOperationsLayout
      active="Dashboard"
      title="Manager Dashboard"
      subtitle="Daily order, delivery, and customer support workspace."
    >
      <section style={styles.profileCard}>
        <div style={styles.avatar}>{initial}</div>
        <h2 style={styles.name}>{manager.name}</h2>
        <p style={styles.role}>{manager.role}</p>
        <div style={styles.infoGrid}>
          <InfoBox label="Email" value={manager.email} />
          <InfoBox label="Phone" value={manager.phone} />
          <InfoBox label="Department" value={manager.department} />
          <InfoBox label="Role" value={manager.role} />
          <InfoBox label="Location" value={manager.location} />
          <InfoBox label="Last Login" value={lastLogin} />
        </div>
      </section>

      <section style={styles.actionGrid}>
        {actions.map(({ icon: Icon, title, body, path }) => (
          <button
            key={title}
            style={getActionCardStyle(title)}
            onMouseEnter={() => setActiveCard(title)}
            onMouseLeave={() => setActiveCard("")}
            onMouseDown={() => setBlinkCard(title)}
            onMouseUp={() => setBlinkCard("")}
            onClick={() => openAction(title, path)}
          >
            <Icon style={styles.actionIcon} />
            <h3 style={styles.actionTitle}>{title}</h3>
            <p style={styles.actionBody}>{body}</p>
          </button>
        ))}
      </section>
    </ManagerOperationsLayout>
  );
};

const InfoBox = ({ label, value }) => (
  <div style={styles.infoBox}>
    <h3 style={styles.infoLabel}>{label}</h3>
    <p style={styles.infoValue}>{value}</p>
  </div>
);

const styles = {
  profileCard: {
    ...panel.card,
    textAlign: "center",
    padding: 34,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: "50%",
    margin: "0 auto 18px",
    background: "#f59e0b",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 42,
    fontWeight: 800,
  },
  name: { margin: "0 0 6px", fontSize: 30 },
  role: { margin: "0 0 28px", color: "#f59e0b", fontWeight: 800 },
  infoGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 },
  infoBox: { background: "#f8f9fa", border: "1px solid #e5e7eb", borderRadius: 10, padding: 20, textAlign: "left" },
  infoLabel: { margin: "0 0 12px", fontSize: 17 },
  infoValue: { margin: 0 },
  actionGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(235px, 1fr))", gap: 18, marginTop: 24 },
  actionCard: {
    ...panel.card,
    textAlign: "left",
    cursor: "pointer",
    minHeight: 170,
    transition: "background .12s ease, transform .12s ease, box-shadow .12s ease, border-color .12s ease",
  },
  orangeBlinkCard: {
    background: "#fff7ed",
    borderColor: "#f59e0b",
    boxShadow: "0 0 0 3px rgba(245,158,11,0.18), 0 12px 26px rgba(245,158,11,0.24)",
    transform: "translateY(-2px)",
  },
  actionIcon: { color: "#f59e0b", fontSize: 26, marginBottom: 12 },
  actionTitle: { margin: "0 0 12px", fontSize: 18 },
  actionBody: { margin: 0, color: "#3f3f46" },
};

export default ManagerDashboard;
