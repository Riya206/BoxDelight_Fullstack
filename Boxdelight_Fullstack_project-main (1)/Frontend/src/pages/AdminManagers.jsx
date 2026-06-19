import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaBoxOpen,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaBell,
  FaHome,
  FaSearch,
  FaShoppingBag,
  FaTags,
  FaUsers
} from "react-icons/fa";
import logo from "../assets/logo.png";
import AdminPagination from "../components/AdminPagination";
import AdminPageActions from "../components/AdminPageActions";

const initialManagers = [
  {
    id: "default-manager",
    name: "Riya Sharma",
    email: "manager@boxdelight.com",
    phone: "+91 9876543211",
    role: "Operations Manager",
    responsibilities: "Orders, deliveries, support",
    status: "Active",
    joined: "11 Jun 2026"
  }
];

const getStoredManagers = () => {
  try {
    const stored = localStorage.getItem("adminManagers");
    if (!stored) return initialManagers;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.length ? parsed : initialManagers;
  } catch {
    return initialManagers;
  }
};

const AdminManagers = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [managers, setManagers] = useState(getStoredManagers);
  const [editingManager, setEditingManager] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const response = await axios.get("http://localhost:8080/managers");
        const apiManagers = response.data || [];

        if (apiManagers.length) {
          setManagers(apiManagers);
          localStorage.setItem("adminManagers", JSON.stringify(apiManagers));
          return;
        }

        await axios.post("http://localhost:8080/managers", initialManagers[0]);
      } catch (error) {
        console.log(error);
      }
    };

    fetchManagers();
  }, []);

  const filteredManagers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return managers;
    return managers.filter((manager) =>
      [manager.name, manager.email, manager.role, manager.status]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [managers, search]);

  const managerPageCount = Math.max(1, Math.ceil(filteredManagers.length / pageSize));
  const safeManagerPage = Math.min(currentPage, managerPageCount);
  const paginatedManagers = filteredManagers.slice(
    (safeManagerPage - 1) * pageSize,
    safeManagerPage * pageSize
  );

  const toggleManager = async (id) => {
    let nextStatus = "";

    setManagers((current) => {
      const updated = current.map((manager) =>
        {
          if (manager.id !== id) return manager;
          nextStatus = manager.status === "Active" ? "Disabled" : "Active";
          return { ...manager, status: nextStatus };
        }
      );
      localStorage.setItem("adminManagers", JSON.stringify(updated));
      return updated;
    });

    if (id && nextStatus) {
      try {
        await axios.put(
          `http://localhost:8080/managers/${id}/status`,
          null,
          { params: { status: nextStatus } }
        );
      } catch (error) {
        console.log(error);
      }
    }
  };

  const openEditManager = (manager) => {
    setEditingManager({ ...manager });
  };

  const updateEditingManager = (field, value) => {
    setEditingManager((current) => ({ ...current, [field]: value }));
  };

  const saveManager = async () => {
    let savedManager = editingManager;

    try {
      const response = await axios.post(
        "http://localhost:8080/managers",
        editingManager
      );
      savedManager = response.data || editingManager;
    } catch (error) {
      console.log(error);
    }

    setManagers((current) => {
      const updated = current.map((manager) =>
        manager.id === editingManager.id ? savedManager : manager
      );
      localStorage.setItem("adminManagers", JSON.stringify(updated));
      localStorage.setItem(
        "managerProfile",
        JSON.stringify({
          name: savedManager.name,
          email: savedManager.email,
          phone: savedManager.phone,
          role: savedManager.role,
          responsibilities: savedManager.responsibilities,
          status: savedManager.status,
        })
      );
      return updated;
    });
    setEditingManager(null);
  };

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
        <div style={styles.brandRow}>
          <button type="button" style={styles.brandButton} onClick={() => navigate("/")}><img src={logo} alt="BoxDelight" style={styles.logo} /><strong style={styles.brand}>BoxDelight</strong></button>
        </div>
        <nav style={styles.menu}>
          {menu.map(([Icon, label, path]) => (
            <button
              key={label}
              style={label === "Managers" ? styles.activeMenu : styles.menuButton}
              onClick={() => navigate(path)}
            >
              <Icon /> {label}
            </button>
          ))}
        </nav>
      </aside>

      <main style={styles.main}>
        <AdminPageActions />
        <div style={styles.pageHeader}>
          <div>
            <p style={styles.eyebrow}>ADMINISTRATION</p>
            <h1 style={styles.title}>Manage Managers</h1>
            <p style={styles.subtitle}>Control manager access for daily order, support, and delivery operations.</p>
          </div>
          <span style={styles.countBadge}>{managers.length} manager</span>
        </div>

        <section style={styles.card}>
          <div style={styles.toolbar}>
            <div style={styles.searchBox}>
              <FaSearch color="#9ca3af" />
              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search manager by name, email, role, or status"
                style={styles.searchInput}
              />
            </div>
          </div>

          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  {['Manager', 'Role', 'Responsibilities', 'Status', 'Joined', 'Account Access'].map((heading) => (
                    <th key={heading} style={styles.th}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedManagers.map((manager) => (
                  <tr key={manager.id}>
                    <td style={styles.td}>
                      <div style={styles.managerCell}>
                        <span style={styles.avatar}>{manager.name.charAt(0)}</span>
                        <div><strong>{manager.name}</strong><div style={styles.email}>{manager.email}</div></div>
                      </div>
                    </td>
                    <td style={styles.td}>{manager.role}</td>
                    <td style={styles.td}>{manager.responsibilities}</td>
                    <td style={styles.td}>
                      <span style={manager.status === "Active" ? styles.activeBadge : styles.disabledBadge}>{manager.status}</span>
                    </td>
                    <td style={styles.td}>{manager.joined}</td>
                    <td style={styles.td}>
                      <div style={styles.actionGroup}>
                        <button
                          style={styles.editButton}
                          onClick={() => openEditManager(manager)}
                        >
                          Edit
                        </button>
                        <button
                          style={manager.status === "Active" ? styles.disableButton : styles.enableButton}
                          onClick={() => toggleManager(manager.id)}
                        >
                          {manager.status === "Active" ? "Disable" : "Enable"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <AdminPagination
            page={safeManagerPage}
            pageSize={pageSize}
            totalItems={filteredManagers.length}
            onPageChange={setCurrentPage}
            label="managers"
          />
        </section>

        {editingManager && (
          <div style={styles.modalOverlay}>
            <section style={styles.modal}>
              <div style={styles.modalHeader}>
                <div>
                  <p style={styles.eyebrow}>ADMIN CONTROL</p>
                  <h2 style={styles.modalTitle}>Edit Manager</h2>
                </div>
                <button style={styles.closeButton} onClick={() => setEditingManager(null)}>x</button>
              </div>

              <div style={styles.formGrid}>
                <label style={styles.label}>
                  Name
                  <input
                    style={styles.input}
                    value={editingManager.name}
                    onChange={(event) => updateEditingManager("name", event.target.value)}
                  />
                </label>
                <label style={styles.label}>
                  Email
                  <input
                    style={styles.input}
                    value={editingManager.email}
                    onChange={(event) => updateEditingManager("email", event.target.value)}
                  />
                </label>
                <label style={styles.label}>
                  Phone
                  <input
                    style={styles.input}
                    value={editingManager.phone || ""}
                    onChange={(event) => updateEditingManager("phone", event.target.value)}
                  />
                </label>
                <label style={styles.label}>
                  Role
                  <input
                    style={styles.input}
                    value={editingManager.role}
                    onChange={(event) => updateEditingManager("role", event.target.value)}
                  />
                </label>
                <label style={{ ...styles.label, gridColumn: "1 / -1" }}>
                  Responsibilities
                  <textarea
                    style={{ ...styles.input, minHeight: 90, resize: "vertical" }}
                    value={editingManager.responsibilities}
                    onChange={(event) => updateEditingManager("responsibilities", event.target.value)}
                  />
                </label>
              </div>

              <div style={styles.modalActions}>
                <button style={styles.cancelButton} onClick={() => setEditingManager(null)}>Cancel</button>
                <button style={styles.saveButton} onClick={saveManager}>Save Changes</button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

const styles = {
  page: { display: "flex", height: "100vh", overflow: "hidden", background: "#f4f4f5", color: "#18181b" },
  sidebar: { width: "280px", height: "100vh", flexShrink: 0, position: "sticky", top: 0, overflowY: "auto", background: "#fff", borderRight: "1px solid #e5e7eb", padding: "25px", display: "flex", flexDirection: "column", boxSizing: "border-box" },
  brandRow: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "35px" },brandButton: { border: 0, background: "transparent", display: "flex", alignItems: "center", gap: "12px", padding: 0, cursor: "pointer", minWidth: 0 },
  iconButton: {  width: "28px", height: "36px", flexShrink: 0, border: 0, background: "transparent", cursor: "pointer",  placeItems: "center", padding: 0, color: "#111", fontSize: "20px" , display: "none" },
  logo: { width: "32px", height: "32px", objectFit: "contain", flexShrink: 0 },
  brand: { fontSize: "22px", fontWeight: 800, fontFamily: "Georgia, 'Times New Roman', serif", lineHeight: 1, whiteSpace: "nowrap" },
  menu: { display: "flex", flexDirection: "column", gap: "12px" },
  menuButton: { border: 0, background: "#f9fafb", padding: "14px", borderRadius: "14px", display: "flex", alignItems: "center", gap: "14px", fontSize: "16px", cursor: "pointer", color: "#111" },
  activeMenu: { border: 0, background: "#fff7ed", color: "#f59e0b", padding: "14px", borderRadius: "14px", display: "flex", alignItems: "center", gap: "14px", fontSize: "16px", fontWeight: 700, cursor: "pointer" },
  logout: { width: "100%", marginTop: "40px", border: 0, borderRadius: "14px", padding: "16px", background: "#fff1f0", color: "#ef4444", fontSize: "16px", fontWeight: 500, cursor: "pointer", textAlign: "left" },
  main: { flex: 1, height: "100vh", padding: "34px", minWidth: 0, overflowY: "auto", boxSizing: "border-box" },
  pageHeader: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "20px", marginBottom: "24px" },
  eyebrow: { margin: 0, color: "#b45309", fontSize: "12px", fontWeight: 800 },
  title: { margin: "6px 0", fontSize: "36px" },
  subtitle: { margin: 0, color: "#71717a" },
  countBadge: { padding: "9px 13px", borderRadius: "999px", background: "#fff7ed", color: "#b45309", fontWeight: 700, border: "1px solid #fed7aa" },
  card: { background: "#fff", borderRadius: "10px", padding: "22px", boxShadow: "0 8px 24px rgba(0,0,0,.06)" },
  toolbar: { display: "flex", marginBottom: "18px" },
  searchBox: { flex: 1, display: "flex", alignItems: "center", gap: "10px", border: "1px solid #ddd", borderRadius: "8px", padding: "0 14px" },
  searchInput: { width: "100%", border: 0, outline: 0, padding: "13px 0", fontSize: "14px" },
  tableWrap: { overflowX: "auto" },
  table: { width: "100%", minWidth: "860px", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "14px", background: "#faf7f2", color: "#78583f", fontSize: "13px" },
  td: { padding: "16px 14px", borderBottom: "1px solid #eee", fontSize: "14px" },
  managerCell: { display: "flex", alignItems: "center", gap: "12px", minWidth: "210px" },
  avatar: { width: "42px", height: "42px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#f59e0b", color: "#fff", fontWeight: 800 },
  email: { color: "#71717a", fontSize: "13px", marginTop: "4px" },
  activeBadge: { background: "#dcfce7", color: "#15803d", borderRadius: "999px", padding: "6px 10px", fontWeight: 700 },
  disabledBadge: { background: "#f4f4f5", color: "#71717a", borderRadius: "999px", padding: "6px 10px", fontWeight: 700 },
  actionGroup: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },
  editButton: { border: "1px solid #fed7aa", background: "#fff7ed", color: "#b45309", padding: "8px 13px", borderRadius: "7px", fontWeight: 700, cursor: "pointer" },
  disableButton: { border: "1px solid #fecaca", background: "#fff1f2", color: "#dc2626", padding: "8px 13px", borderRadius: "7px", fontWeight: 700, cursor: "pointer" },
  enableButton: { border: "1px solid #bbf7d0", background: "#f0fdf4", color: "#15803d", padding: "8px 13px", borderRadius: "7px", fontWeight: 700, cursor: "pointer" },
  modalOverlay: { position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.35)", display: "grid", placeItems: "center", padding: 20, zIndex: 1000 },
  modal: { width: "min(680px, 100%)", background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 20px 50px rgba(0,0,0,.18)" },
  modalHeader: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 18 },
  modalTitle: { margin: "4px 0 0", fontSize: 28 },
  closeButton: { width: 36, height: 36, border: "1px solid #e5e7eb", borderRadius: 10, background: "#fff", cursor: "pointer", fontWeight: 800 },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 },
  label: { display: "grid", gap: 8, fontWeight: 700, color: "#3f2a1d" },
  input: { border: "1px solid #d8d2ca", borderRadius: 10, padding: "12px 14px", fontSize: 15, outlineColor: "#f59e0b", fontFamily: "inherit" },
  modalActions: { display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 20 },
  cancelButton: { border: "1px solid #d8d2ca", background: "#fff", borderRadius: 10, padding: "12px 18px", fontWeight: 700, cursor: "pointer" },
  saveButton: { border: 0, background: "#f59e0b", color: "#fff", borderRadius: 10, padding: "12px 20px", fontWeight: 800, cursor: "pointer" }
};

export default AdminManagers;
