import React from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaBoxOpen, FaCalendarAlt, FaHeadset, FaHome, FaSignOutAlt, FaTruck, FaUser, FaUsers } from "react-icons/fa";
import logo from "../assets/logo.png";

const items = [
  [FaHome, "Dashboard", "/manager"],
  [FaBoxOpen, "Orders", "/manager-orders"],
  [FaTruck, "Deliveries", "/manager-deliveries"],
  [FaHeadset, "Support", "/manager-support"],
  [FaUsers, "Customer Details", "/manager-customers"],
  [FaCalendarAlt, "Schedule", "/manager-schedule"],
  [FaBell, "Subscription Updates", "/manager-subscription-updates"],
];

const ManagerOperationsLayout = ({ active, title, subtitle, children }) => {
  const navigate = useNavigate();

  const logout = () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
      const emailKey = String(currentUser?.email || "").trim().toLowerCase();
      const now = new Date().toISOString();

      if (emailKey) {
        localStorage.setItem(`lastLogout:${emailKey}`, now);
        localStorage.setItem(`lastActive:${emailKey}`, now);
        localStorage.setItem(`activityStatus:${emailKey}`, "inactive");
      }
    } catch {
      // Ignore malformed local session data during logout.
    }

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/signin");
  };

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <div style={styles.brandRow}>
          <button
            type="button"
            style={styles.brandButton}
            onClick={() => navigate("/")}
          >
            <img src={logo} alt="BoxDelight" style={styles.logo} />
            <strong style={styles.brand}>BoxDelight</strong>
          </button>
        </div>

        <nav style={styles.navigation}>
          {items.map(([Icon, label, path]) => (
            <button
              key={label}
              style={active === label ? styles.activeButton : styles.menuButton}
              onClick={() => navigate(path)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </nav>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <p style={styles.eyebrow}>MANAGER WORKSPACE</p>
            <h1 style={styles.title}>{title}</h1>
            <p style={styles.subtitle}>{subtitle}</p>
          </div>

          <div style={styles.accountActions}>
            <button
              type="button"
              style={styles.profileButton}
              onClick={() => navigate("/manager-profile")}
              aria-label="Open manager profile"
            >
              <FaUser />
            </button>

            <button style={styles.logoutButton} onClick={logout}>
              <FaSignOutAlt />
              Log Out
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export const managerPanelStyles = {
  card: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 22, boxShadow: "0 5px 18px rgba(0,0,0,.04)" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 },
  badge: { display: "inline-flex", padding: "6px 10px", borderRadius: 999, background: "#fff7ed", color: "#b45309", fontSize: 12, fontWeight: 700 },
  button: { border: 0, borderRadius: 8, padding: "11px 16px", background: "#f59e0b", color: "#fff", fontWeight: 700, cursor: "pointer" },
  muted: { color: "#6b7280", margin: 0 },
};

const styles = {
  page: { display: "flex", height: "100vh", overflow: "hidden", background: "#f5f5f5", color: "#18181b" },
  sidebar: { width: 290, height: "100vh", flexShrink: 0, overflowY: "auto", background: "#fff", borderRight: "1px solid #e5e7eb", padding: 25, boxSizing: "border-box" },
  brandRow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 35 },
  backButton: { display: "none", width: 28, height: 36, flexShrink: 0, border: 0, background: "transparent", cursor: "pointer", fontSize: 22, display: "grid", placeItems: "center", padding: 0, color: "#111" },
  brandButton: { border: 0, background: "transparent", display: "flex", alignItems: "center", gap: 12, padding: 0, cursor: "pointer" },
  logo: { width: 32, height: 32, objectFit: "contain" },
  brand: { fontSize: 22, fontWeight: 800, fontFamily: "Georgia, 'Times New Roman', serif", lineHeight: 1, whiteSpace: "nowrap" },
  accountActions: { display: "grid", gridTemplateColumns: "42px 150px", gap: 10, alignItems: "center" },
  navigation: { display: "flex", flexDirection: "column", gap: 12 },
  menuButton: { width: "100%", border: 0, borderRadius: 12, padding: "14px 13px", display: "flex", alignItems: "center", gap: 12, background: "#f8f9fa", color: "#111827", fontSize: 16, cursor: "pointer", textAlign: "left", whiteSpace: "nowrap", boxSizing: "border-box" },
  activeButton: { width: "100%", border: 0, borderRadius: 12, padding: "14px 13px", display: "flex", alignItems: "center", gap: 12, background: "#fff7ed", color: "#f59e0b", fontSize: 16, fontWeight: 700, cursor: "pointer", textAlign: "left", whiteSpace: "nowrap", boxSizing: "border-box" },
  logoutButton: { width: "100%", border: 0, borderRadius: 12, padding: 14, background: "#fff1f2", color: "#ef4444", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 12 },
  main: { flex: 1, height: "100vh", overflowY: "auto", padding: 34, boxSizing: "border-box", minWidth: 0 },
  header: { marginBottom: 24, display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20 },
  profileButton: { width: 42, height: 42, border: 0, background: "#f9fafb", borderRadius: 12, color: "#000", cursor: "pointer", fontSize: 24, display: "grid", placeItems: "center", padding: 0 },
  eyebrow: { margin: 0, color: "#b45309", fontSize: 12, fontWeight: 800 },
  title: { margin: "7px 0 6px", fontSize: 36 },
  subtitle: { margin: 0, color: "#6b7280" },
};

export default ManagerOperationsLayout;
