import React from "react";
import { FaSignOutAlt, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AdminPageActions = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/signin");
  };

  return (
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
  );
};

export default AdminPageActions;

const styles = {
  accountActions: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "14px",
    marginBottom: "18px",
    width: "100%"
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
  }
};
