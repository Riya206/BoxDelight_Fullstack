import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaBox,
  FaHeart,
  FaMapMarkerAlt,
  FaSignOutAlt,
  FaUser
} from "react-icons/fa";

const AccountDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user =
    JSON.parse(localStorage.getItem("user"));
  const savedRegisteredName =
    user?.email
      ? localStorage.getItem(
          `registeredName:${user.email.trim().toLowerCase()}`
        )
      : "";
  const displayName =
    formatDisplayName(
      savedRegisteredName ||
      user?.name ||
      user?.email?.split("@")[0] ||
      user?.email
    );

  const isActive = (path) => {
    if (path === "/orders") {
      return location.pathname === "/orders" || location.pathname === "/trackorder";
    }

    if (path === "/subscriptions") {
      return [
        "/subscriptions",
        "/subscription-schedule",
        "/change-delivery-date",
        "/skip-delivery",
        "/pause-subscription",
        "/cancel-subscription"
      ].includes(location.pathname);
    }

    return location.pathname === path;
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.alert("Logged out successfully");
    navigate("/signup");
  };

  return (
    <aside style={styles.sidebar}>
      <div style={styles.profileCard}>
        <div style={styles.avatar}>
          <FaUser />
        </div>

        {user ? (
          <>
            <h2 style={styles.name}>
              {displayName}
            </h2>
          </>
        ) : (
          <button
            style={styles.signInBtn}
            onClick={() => navigate("/signin")}
          >
            Sign In
          </button>
        )}
      </div>

      <div style={styles.menu}>
        <button
          style={{
            ...styles.menuBtn,
            ...(isActive("/userprofile") ? styles.activeBtn : {})
          }}
          onClick={() => navigate("/userprofile")}
        >
          <FaUser />
          My Account
        </button>

        <button
          style={{
            ...styles.menuBtn,
            ...(isActive("/orders") ? styles.activeBtn : {})
          }}
          onClick={() => navigate("/orders")}
        >
          <FaBox />
          My Orders
        </button>

        <button
          style={{
            ...styles.menuBtn,
            ...(isActive("/wishlist") ? styles.activeBtn : {})
          }}
          onClick={() => navigate("/wishlist")}
        >
          <FaHeart />
          Wishlist
        </button>

        <button
          style={{
            ...styles.menuBtn,
            ...(isActive("/addresses") ? styles.activeBtn : {})
          }}
          onClick={() => navigate("/addresses")}
        >
          <FaMapMarkerAlt />
          Addresses
        </button>

        <button
          style={{
            ...styles.menuBtn,
            ...(isActive("/subscriptions") ? styles.activeBtn : {})
          }}
          onClick={() => navigate("/subscriptions")}
        >
          <FaBox />
          Subscriptions
        </button>

        <button
          style={{
            ...styles.menuBtn,
            ...(isActive("/help") ? styles.activeBtn : {})
          }}
          onClick={() => navigate("/help")}
        >
          Need Help?
        </button>

        <button
          style={styles.logoutBtn}
          onClick={logout}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  );
};

const formatDisplayName = (value) => {
  const cleanName = (value || "")
    .replace(/[0-9]/g, "")
    .trim();

  if (!cleanName) {
    return value || "";
  }

  return cleanName
    .split(" ")
    .filter(Boolean)
    .map(
      (part) =>
        part.charAt(0).toUpperCase() +
        part.slice(1).toLowerCase()
    )
    .join(" ");
};

const styles = {
  sidebar: {
    width: "300px",
    flex: "0 0 300px",
    position: "sticky",
    top: "24px",
    alignSelf: "flex-start"
  },

  profileCard: {
    background: "#fff",
    borderRadius: "24px",
    padding: "30px",
    textAlign: "center",
    marginBottom: "25px"
  },

  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    background: "#f59e0b",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
    fontSize: "34px"
  },

  name: {
    fontSize: "24px",
    margin: "0 0 8px"
  },

  email: {
    color: "#444",
    margin: 0,
    overflowWrap: "anywhere"
  },

  signInBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "12px 28px",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer"
  },

  menu: {
    background: "#fff",
    borderRadius: "24px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  menuBtn: {
    border: "none",
    background: "#f9fafb",
    color: "#111",
    padding: "16px",
    borderRadius: "14px",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    textAlign: "left"
  },

  activeBtn: {
    background: "#fff7ed",
    color: "#f59e0b",
    fontWeight: "700"
  },

  logoutBtn: {
    border: "none",
    background: "#fff1f0",
    color: "#ef4444",
    padding: "16px",
    borderRadius: "14px",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    textAlign: "left"
  }
};

export default AccountDashboard;
