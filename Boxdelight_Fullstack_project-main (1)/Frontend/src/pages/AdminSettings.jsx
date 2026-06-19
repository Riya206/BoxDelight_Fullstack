import React from "react";
import {
  FaHome,
  FaBoxOpen,
  FaShoppingBag,
  FaUsers,
  FaChartBar,
  FaTags,
  FaUser,
  FaUserCircle,
  FaEdit,
  FaFileAlt,
  FaBell,
  FaSignOutAlt
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const admin = {
  name: "Admin",
  email: "boxdelightcare@gmail.com",
  phone: "+91 9750355779",
  role: "Super Admin",
  department: "Management",
  location: "Coimbatore, Tamil Nadu"
};

const AdminSettings = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/signin");
  };

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <div style={styles.topSection}>
<div style={styles.logoBox} onClick={() => navigate("/")} role="button" tabIndex={0}>
            <img src={logo} alt="logo" style={styles.logoImage} />
            <h2 style={styles.logo}>BoxDelight</h2>
          </div>
        </div>

        <div style={styles.menu}>
          <button style={styles.menuBtn} onClick={() => navigate("/admin")}>
            <FaHome />
            Dashboard
          </button>

          <button style={styles.menuBtn} onClick={() => navigate("/admin-orders")}>
            <FaBoxOpen />
            Orders
          </button>

          <button style={styles.menuBtn} onClick={() => navigate("/admin-products")}>
            <FaShoppingBag />
            Products
          </button>

          <button style={styles.menuBtn} onClick={() => navigate("/admin-customers")}>
            <FaUsers />
            Customers
          </button>

          <button style={styles.menuBtn} onClick={() => navigate("/admin-analytics")}>
            <FaChartBar />
            Analytics
          </button>

          <button style={styles.menuBtn} onClick={() => navigate("/admin-categories")}>
            <FaTags />
            Categories
          </button>

          <button style={styles.menuBtn} onClick={() => navigate("/admin-managers")}>
            <FaUsers />
            Managers
          </button>

          <button style={styles.menuBtn} onClick={() => navigate("/admin-subscription-updates")}><FaBell />Subscription Updates</button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-reports")}>
            <FaFileAlt />
            Reports
          </button>

        </div>
      </div>

      <main style={styles.main}>
        <div style={styles.mainHeader}>
          <h1 style={styles.title}>Admin Profile</h1>
          <div style={styles.accountActions}>
            <button
              type="button"
              style={styles.profileIconBtn}
              onClick={() => navigate("/admin-settings")}
              aria-label="Open admin profile"
            >
              <FaUser />
            </button>
            <button type="button" style={styles.logoutBtn} onClick={logout}>
              <FaSignOutAlt />
              Log Out
            </button>
          </div>
        </div>

        <section style={styles.profileLayout}>
          <div style={styles.profileBox}>
            <FaUserCircle style={styles.avatarIcon} />
            <div style={styles.detailStack}>
              <p style={styles.detailLine}>Name: {admin.name}</p>
              <p style={styles.detailLine}>Email: {admin.email}</p>
              <p style={styles.detailLine}>Phone No: {admin.phone}</p>
            </div>
            <button
              style={styles.editBtn}
              onClick={() => navigate("/admin-edit-profile")}
            >
              <FaEdit />
              Edit Profile
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminSettings;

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
    gap: "14px",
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
    color: "#000",
    margin: 0
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  menuBtn: {
    background: "#f9fafb",
    border: "none",
    padding: "14px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    color: "#111",
    fontSize: "16px"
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
    gap: "12px",
    justifyContent: "center"
  },
  main: {
    flex: 1,
    height: "100vh",
    minWidth: 0,
    overflowY: "auto",
    boxSizing: "border-box",
    padding: "40px"
  },
  mainHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    marginBottom: "28px"
  },
  title: {
    fontSize: "36px",
    margin: 0,
    color: "#111"
  },
  accountActions: {
    display: "grid",
    gridTemplateColumns: "42px 150px",
    alignItems: "center",
    gap: "14px"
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
  profileLayout: {
    display: "grid",
    gridTemplateColumns: "minmax(280px, 760px)",
    gap: "18px",
    justifyContent: "center",
    alignItems: "start"
  },
  profileBox: {
    background: "white",
    borderRadius: "8px",
    padding: "34px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "left",
    boxShadow: "0 10px 26px rgba(23,32,51,0.08)"
  },
  avatarIcon: {
    fontSize: "96px",
    color: "#f59e0b",
    marginBottom: "28px"
  },
  detailStack: {
    width: "100%",
    maxWidth: "430px",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  detailLine: {
    margin: 0,
    padding: "16px",
    borderRadius: "6px",
    background: "#f7f8fa",
    border: "1px solid #e5e7eb",
    color: "#111",
    fontSize: "17px",
    overflowWrap: "anywhere"
  },
  editBox: {
    background: "white",
    borderRadius: "8px",
    padding: "24px",
    boxShadow: "0 10px 26px rgba(23,32,51,0.08)"
  },
  editBtn: {
    width: "100%",
    maxWidth: "430px",
    marginTop: "20px",
    height: "52px",
    border: "none",
    borderRadius: "8px",
    background: "#f59e0b",
    color: "white",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px"
  }
};
