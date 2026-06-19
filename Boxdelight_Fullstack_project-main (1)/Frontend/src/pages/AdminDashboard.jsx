import React, { useState } from "react";
import {
  FaHome,
  FaBoxOpen,
  FaShoppingBag,
  FaUsers,
  FaChartBar,
  FaTags,
  FaCog,
  FaFileAlt,
  FaBell,
  FaSignOutAlt,
  FaUser
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";

const AdminDashboard = () => {

  const navigate = useNavigate();
  const [activeCard, setActiveCard] = useState("");
  const [blinkCard, setBlinkCard] = useState("");
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/signin");
  };

  const formatLastLogin = () => {
    const savedLogin = localStorage.getItem("adminLastLogin");
    const loginDate = savedLogin ? new Date(savedLogin) : new Date();

    if (Number.isNaN(loginDate.getTime())) {
      return "Just now";
    }

    const isToday = loginDate.toDateString() === new Date().toDateString();
    const time = loginDate.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    if (isToday) {
      return `Today, ${time}`;
    }

    return `${loginDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })}, ${time}`;
  };

  const responsibilities = [
    {
      id: "products",
      icon: FaShoppingBag,
      title: "Manage Products",
      body: "Add, edit, and delete subscription boxes and products.",
      path: "/admin-products"
    },
    {
      id: "categories",
      icon: FaTags,
      title: "Manage Categories",
      body: "Organize products and maintain all shopping categories.",
      path: "/admin-categories"
    },
    {
      id: "managers",
      icon: FaUsers,
      title: "Manage Managers",
      body: "View manager accounts and enable or disable their access.",
      path: "/admin-managers"
    },
    {
      id: "analytics",
      icon: FaChartBar,
      title: "Analytics & Revenue",
      body: "Review real sales, revenue, customer, and order analytics.",
      path: "/admin-analytics"
    },
    {
      id: "orders",
      icon: FaBoxOpen,
      title: "View All Orders",
      body: "Monitor every customer order and its current status.",
      path: "/admin-orders"
    },
    {
      id: "customers",
      icon: FaUsers,
      title: "View All Customers",
      body: "Search customers and review their order activity.",
      path: "/admin-customers"
    },
    {
      id: "profile",
      icon: FaCog,
      title: "Admin Profile",
      body: "View admin details and update account information.",
      path: "/admin-settings"
    },
    {
      id: "subscriptions",
      icon: FaBell,
      title: "Subscription Updates",
      body: "Review cancelled, paused, skipped, and changed subscription deliveries.",
      path: "/admin-subscription-updates"
    },
    {
      id: "reports",
      icon: FaFileAlt,
      title: "Business Reports",
      body: "Generate date-based order reports and export them as CSV.",
      path: "/admin-reports"
    }
  ];

  const getCardStyle = (id) => ({
    ...styles.responsibilityCard,
    ...(activeCard === id || blinkCard === id ? styles.orangeBlinkCard : {})
  });

  const openCard = (id, path) => {
    setBlinkCard(id);
    setTimeout(() => {
      setBlinkCard("");
      navigate(path);
    }, 140);
  };

  return (

    <div style={styles.page}>

      {/* SIDEBAR */}

      <div style={styles.sidebar}>

        <div style={styles.topSection}>
<div style={styles.logoBox} onClick={() => navigate("/")} role="button" tabIndex={0}>

            <img
              src={logo}
              alt="logo"
              style={styles.logoImage}
            />

            <h2 style={styles.logo}>
              BoxDelight
            </h2>
    

          </div>

        </div>

        {/* MENU */}

        <div style={styles.menu}>

          <button
            style={styles.activeMenuBtn}
            onClick={() => navigate("/admin")}
          >
            <FaHome />
            Dashboard
          </button>

          <button
            style={styles.menuBtn}
            onClick={() => navigate("/admin-orders")}
          >
            <FaBoxOpen />
            Orders
          </button>

          <button
            style={styles.menuBtn}
            onClick={() => navigate("/admin-products")}
          >
            <FaShoppingBag />
            Products
          </button>

          <button
            style={styles.menuBtn}
            onClick={() => navigate("/admin-customers")}
          >
            <FaUsers />
            Customers
          </button>

          <button
            style={styles.menuBtn}
            onClick={() => navigate("/admin-analytics")}
          >
            <FaChartBar />
            Analytics
          </button>

          <button
            style={styles.menuBtn}
            onClick={() => navigate("/admin-categories")}
          >
            <FaTags />
            Categories
          </button>

          <button style={styles.menuBtn} onClick={() => navigate("/admin-managers")}>
            <FaUsers />
            Managers
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-subscription-updates")}>
            <FaBell />
            Subscription Updates
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-reports")}>
            <FaFileAlt />
            Reports
          </button>
        </div>

      </div>

      {/* MAIN */}

      <div style={styles.main}>

        <div style={styles.mainHeader}>
          <h1 style={styles.heading}>
            Admin Control Center
          </h1>

          <div style={styles.accountActions}>
            <button
              type="button"
              style={styles.profileIconBtn}
              onClick={() => navigate("/admin-settings")}
              aria-label="Open admin profile"
            >
              <FaUser />
            </button>

            <button
              style={styles.logoutBtn}
              onClick={logout}
            >
              <FaSignOutAlt />
              Log Out
            </button>
          </div>
        </div>

        <div style={styles.profileCard}>
          <div style={styles.identityRow}>
            <div>
              <p style={styles.eyebrow}>ADMINISTRATOR ACCOUNT</p>
              <h2 style={styles.profileName}>Admin</h2>
              <p style={styles.profileEmail}>boxdelightcare@gmail.com</p>
            </div>

            <span style={styles.profileRole}>Super Admin</span>
          </div>

          <div style={styles.infoContainer}>

            <div style={styles.infoBox}>
              <h3>Email</h3>
              <a
                href="mailto:boxdelightcare@gmail.com"
                style={styles.emailLink}
              >
                boxdelightcare@gmail.com
              </a>
            </div>

            <div style={styles.infoBox}>
              <h3>Phone</h3>
              <p>+91 9750355779</p>
            </div>

            <div style={styles.infoBox}>
              <h3>Department</h3>
              <p>Management</p>
            </div>

            <div style={styles.infoBox}>
              <h3>Role</h3>
              <p>Full Access Admin</p>
            </div>

            <div style={styles.infoBox}>
              <h3>Location</h3>
              <p>Coimbatore, Tamil Nadu</p>
            </div>

            <div style={styles.infoBox}>
              <h3>Logged In</h3>
              <p>{formatLastLogin()}</p>
            </div>

          </div>

        </div>

        <div style={styles.responsibilityGrid}>
          {responsibilities.map(({ id, icon: Icon, title, body, path }) => (
            <button
              key={id}
              style={getCardStyle(id)}
              onMouseEnter={() => setActiveCard(id)}
              onMouseLeave={() => setActiveCard("")}
              onMouseDown={() => setBlinkCard(id)}
              onMouseUp={() => setBlinkCard("")}
              onClick={() => openCard(id, path)}
            >
              <Icon style={styles.responsibilityIcon} />
              <h3>{title}</h3>
              <p>{body}</p>
            </button>
          ))}
        </div>

      </div>

    </div>

  );
};

const styles = {

  page: {
    display: "flex",
    height: "100vh",
    overflow: "hidden",
    background: "#f1f1f1",
    fontFamily: "inherit"
  },

  sidebar: {
    width: "270px",
    height: "100vh",
    flexShrink: 0,
    position: "sticky",
    top: 0,
    boxSizing: "border-box",
    overflowY: "auto",
    background: "white",
    padding: "25px",
    borderRight: "1px solid #eee"
  },

  topSection: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "35px"
  },

  backBtn: {
    
    width: 28,
    height: 36,
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "22px",
    
    placeItems: "center",
    padding: 0,
    color: "#111",
    display: "none"
},
  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    minWidth: 0
  },

  logoImage: {
    width: "32px",
    height: "32px",
    objectFit: "contain",
    flexShrink: 0
},
  logo: {
    fontSize: "22px",
    fontWeight: "800",
    fontFamily: "Georgia, 'Times New Roman', serif",
    lineHeight: 1,
    margin: 0,
    color: "#000"
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  menuBtn: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    width: "100%",
    padding: "14px 13px",
    border: "none",
    borderRadius: "14px",
    background: "#f9fafb",
    cursor: "pointer",
    fontSize: "16px",
    color: "#111",
    textAlign: "left",
    whiteSpace: "nowrap",
    boxSizing: "border-box"
  },

  activeMenuBtn: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    width: "100%",
    padding: "14px 13px",
    border: "none",
    borderRadius: "14px",
    background: "#fff7ed",
    color: "#f59e0b",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "700",
    textAlign: "left",
    whiteSpace: "nowrap",
    boxSizing: "border-box"
  },

  main: {
    flex: 1,
    height: "100vh",
    minWidth: 0,
    overflowY: "auto",
    boxSizing: "border-box",
    padding: "40px"
  },

  heading: {
    fontSize: "38px",
    margin: 0,
    color: "#111",
    letterSpacing: "0"
  },

  mainHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    marginBottom: "28px"
  },

  accountActions: {
    display: "grid",
    gridTemplateColumns: "42px 150px",
    alignItems: "center",
    gap: "14px",
    flexShrink: 0
  },

  profileIconBtn: {
    width: "42px",
    height: "42px",
    border: "none",
    borderRadius: "10px",
    background: "#f9fafb",
    color: "#000",
    display: "grid",
    placeItems: "center",
    cursor: "pointer",
    fontSize: "22px"
  },

  logoutBtn: {
    width: "150px",
    height: "48px",
    border: "none",
    borderRadius: "10px",
    background: "#fff1f0",
    color: "#ef4444",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px"
  },

  profileCard: {
    background: "white",
    borderRadius: "8px",
    padding: "32px",
    borderTop: "4px solid #f59e0b",
    boxShadow: "0 10px 26px rgba(23,32,51,0.08)"
  },

  identityRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "24px",
    paddingBottom: "28px",
    marginBottom: "28px",
    borderBottom: "1px solid #e5e7eb",
    textAlign: "left"
  },

  eyebrow: {
    color: "#f59e0b",
    fontSize: "12px",
    fontWeight: "800",
    margin: "0 0 8px",
    letterSpacing: "0"
  },

  profileName: {
    fontSize: "32px",
    margin: "0 0 6px",
    color: "#111"
  },

  profileRole: {
    color: "#111",
    background: "#fff2d6",
    border: "1px solid #f7c96b",
    fontWeight: "700",
    fontSize: "14px",
    padding: "9px 13px",
    borderRadius: "6px"
  },

  profileEmail: {
    color: "#667085",
    margin: 0,
    fontSize: "15px"
  },

  infoContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))",
    gap: "16px"
  },

  infoBox: {
    background: "#f7f8fa",
    padding: "20px",
    borderRadius: "6px",
    border: "1px solid #e5e7eb",
    textAlign: "left",
    color: "#111"
  },

  emailLink: {
    color: "#b56f00",
    textDecoration: "none",
    fontWeight: "600",
    overflowWrap: "anywhere"
  },

  responsibilityGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "18px",
    marginTop: "24px"
  },

  responsibilityCard: {
    background: "white",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "24px",
    textAlign: "left",
    cursor: "pointer",
    color: "#111",
    boxShadow: "0 7px 18px rgba(23,32,51,0.06)",
    transition: "background .12s ease, border-color .12s ease, box-shadow .12s ease, transform .12s ease"
  },

  orangeBlinkCard: {
    background: "#fff7ed",
    borderColor: "#f59e0b",
    boxShadow: "0 0 0 3px rgba(245,158,11,0.18), 0 12px 26px rgba(245,158,11,0.24)",
    transform: "translateY(-2px)"
  },

  responsibilityIcon: {
    color: "#f59e0b",
    fontSize: "24px",
    marginBottom: "10px"
  }

};

export default AdminDashboard;
