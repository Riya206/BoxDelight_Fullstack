import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaBoxOpen,
  FaChartBar,
  FaFileAlt,
  FaHome,
  FaShoppingBag,
  FaTags,
  FaUsers
} from "react-icons/fa";
import logo from "../assets/logo.png";
import AdminPageActions from "../components/AdminPageActions";
import {
  formatUpdateDate,
  readSubscriptionUpdates
} from "../utils/subscriptionUpdates";

const AdminSubscriptionUpdates = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [updates, setUpdates] = useState(readSubscriptionUpdates());

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/subscription-updates"
        );
        setUpdates(response.data || []);
      } catch (error) {
        console.log(error);
        setUpdates(readSubscriptionUpdates());
      }
    };

    fetchUpdates();
  }, []);

  const filteredUpdates = useMemo(
    () =>
      filter === "All"
        ? updates
        : updates.filter((item) => item.status === filter),
    [filter, updates]
  );

  const menu = [
    [FaHome, "Dashboard", "/admin"],
    [FaBoxOpen, "Orders", "/admin-orders"],
    [FaShoppingBag, "Products", "/admin-products"],
    [FaUsers, "Customers", "/admin-customers"],
    [FaChartBar, "Analytics", "/admin-analytics"],
    [FaTags, "Categories", "/admin-categories"],
    [FaUsers, "Managers", "/admin-managers"],
    [FaBell, "Subscription Updates", "/admin-subscription-updates"],
    [FaFileAlt, "Reports", "/admin-reports"]
  ];

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <button type="button" style={styles.brandButton} onClick={() => navigate("/")}>
          <img src={logo} alt="BoxDelight" style={styles.logo} />
          <strong style={styles.brand}>BoxDelight</strong>
        </button>

        <nav style={styles.menu}>
          {menu.map(([Icon, label, path]) => (
            <button
              key={label}
              style={label === "Subscription Updates" ? styles.activeMenu : styles.menuButton}
              onClick={() => navigate(path)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </nav>
      </aside>

      <main style={styles.main}>
        <AdminPageActions />
        <p style={styles.eyebrow}>CUSTOMER SUBSCRIPTIONS</p>
        <h1 style={styles.title}>Subscription Updates</h1>
        <p style={styles.subtitle}>
          Cancel, pause, skip, and delivery date changes from customers.
        </p>

        <section style={styles.stats}>
          {["All", "Cancelled", "Paused", "Skipped", "Updated"].map((item) => (
            <button
              key={item}
              style={filter === item ? styles.activeFilter : styles.filterBtn}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </section>

        <section style={styles.tableCard}>
          {filteredUpdates.length ? (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    {[
                      "Customer",
                      "Box",
                      "Action",
                      "Resume Date",
                      "Changed Date",
                      "Cancel Reason",
                      "Updated"
                    ].map((heading) => (
                      <th key={heading} style={styles.th}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUpdates.map((item) => (
                    <tr key={item.id}>
                      <td style={styles.td}>
                        <b>{item.customerName}</b>
                        <span style={styles.muted}>{item.customerEmail}</span>
                      </td>
                      <td style={styles.td}>{item.boxName}</td>
                      <td style={styles.td}><span style={styles.status}>{item.actionLabel}</span></td>
                      <td style={styles.td}>{item.resumeDate || "-"}</td>
                      <td style={styles.td}>{item.changedDeliveryDate || "-"}</td>
                      <td style={styles.td}>{item.reason || "-"}</td>
                      <td style={styles.td}>{formatUpdateDate(item.updatedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={styles.empty}>No subscription updates yet.</div>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminSubscriptionUpdates;

const styles = {
  page: { display: "flex", minHeight: "100vh", background: "#f5f5f5" },
  sidebar: { width: "280px", height: "100vh", flexShrink: 0, position: "sticky", top: 0, overflowY: "auto", background: "#fff", borderRight: "1px solid #e5e7eb", padding: "25px", display: "flex", flexDirection: "column", boxSizing: "border-box" },
  brandButton: { border: 0, background: "transparent", display: "flex", alignItems: "center", gap: "12px", padding: 0, marginBottom: "35px", cursor: "pointer", minWidth: 0 },
  logo: { width: 32, height: 32, objectFit: "contain", flexShrink: 0 },
  brand: { fontSize: "22px", fontWeight: 800, fontFamily: "Georgia, 'Times New Roman', serif", lineHeight: 1, whiteSpace: "nowrap" },
  menu: { display: "flex", flexDirection: "column", gap: 12 },
  menuButton: { border: 0, borderRadius: "14px", padding: "14px", display: "flex", alignItems: "center", gap: "12px", background: "#f9fafb", fontSize: "16px", cursor: "pointer", color: "#111", whiteSpace: "nowrap" },
  activeMenu: { border: 0, borderRadius: "14px", padding: "14px 12px", display: "flex", alignItems: "center", gap: "12px", background: "#fff7ed", color: "#f59e0b", fontSize: "15px", fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" },
  main: { flex: 1, padding: "42px", boxSizing: "border-box" },
  eyebrow: { margin: 0, color: "#b45309", fontWeight: 800, fontSize: 13 },
  title: { margin: "8px 0", fontSize: 42 },
  subtitle: { margin: "0 0 24px", color: "#6b7280" },
  stats: { display: "flex", gap: 10, marginBottom: 20 },
  filterBtn: { border: 0, background: "#fff", borderRadius: 10, padding: "10px 16px", cursor: "pointer" },
  activeFilter: { border: 0, background: "#f59e0b", color: "#fff", borderRadius: 10, padding: "10px 16px", cursor: "pointer", fontWeight: 800 },
  tableCard: { background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 6px 18px rgba(0,0,0,.05)" },
  tableWrap: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: 14, background: "#faf7f2", color: "#7c3f10" },
  td: { padding: 14, borderBottom: "1px solid #eee", verticalAlign: "top" },
  muted: { display: "block", color: "#6b7280", fontSize: 13, marginTop: 4 },
  status: { display: "inline-flex", borderRadius: 999, padding: "6px 10px", background: "#fff7ed", color: "#f59e0b", fontWeight: 800 },
  empty: { padding: 35, textAlign: "center", color: "#6b7280" }
};
