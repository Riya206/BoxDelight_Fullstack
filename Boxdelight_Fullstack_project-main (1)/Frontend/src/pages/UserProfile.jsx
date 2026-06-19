import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaBox,
  FaHeart,
  FaMapMarkerAlt,
  FaSignOutAlt,
  FaUser
} from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import UserFooter from "../components/UserFooter";

const UserProfile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const savedRegisteredName = user?.email
    ? localStorage.getItem(
        `registeredName:${user.email.trim().toLowerCase()}`
      )
    : "";
  const displayName = formatDisplayName(
    savedRegisteredName ||
      user?.name ||
      user?.email?.split("@")[0] ||
      user?.email
  );
  const rawSubscriptions =
    JSON.parse(
      localStorage.getItem(
        `subscriptions:${user?.email || "guest"}`
      )
    ) || [];
  const subscriptionKey = `subscriptions:${user?.email || "guest"}`;
  const subscriptions = getUniqueSubscriptions(rawSubscriptions);
  const orderSavings =
    Number(
      localStorage.getItem(
        `orderSavings:${user?.email || "guest"}`
      )
    ) || 0;
  const recentSubscription =
    subscriptions[subscriptions.length - 1];
  const totalSavings =
    subscriptions.reduce((sum, item) => {
      if (item.plan === "quarterly") return sum + 150;
      if (item.plan === "yearly") return sum + 1200;
      return sum;
    }, 0) + orderSavings;
  const [orders, setOrders] = useState([]);
  const isLoggedIn = !!user;

  useEffect(() => {
    if (rawSubscriptions.length !== subscriptions.length) {
      localStorage.setItem(subscriptionKey, JSON.stringify(subscriptions));
    }
  }, [rawSubscriptions.length, subscriptionKey, subscriptions]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (!user?.email) return;

        const response = await axios.get(
          `http://localhost:8080/orders?email=${user.email}`
        );

        setOrders(response.data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrders();
  }, [user?.email]);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.alert("Logged out successfully");
    navigate("/signup");
  };

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <div style={styles.container}>
        <div style={styles.sidebar}>
          <div style={styles.profileCard}>
            <div style={styles.avatar}>
              <FaUser />
            </div>

            {isLoggedIn ? (
              <h2 style={styles.name}>{displayName}</h2>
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
              style={{ ...styles.menuBtn, ...styles.activeBtn }}
              onClick={() => navigate("/userprofile")}
            >
              <FaUser />
              My Account
            </button>
            <button style={styles.menuBtn} onClick={() => navigate("/orders")}>
              <FaBox />
              My Orders
            </button>
            <button style={styles.menuBtn} onClick={() => navigate("/wishlist")}>
              <FaHeart />
              Wishlist
            </button>
            <button style={styles.menuBtn} onClick={() => navigate("/addresses")}>
              <FaMapMarkerAlt />
              Addresses
            </button>
            <button style={styles.menuBtn} onClick={() => navigate("/subscriptions")}>
              <FaBox />
              Subscriptions
            </button>
            <button style={styles.helpBtn} onClick={() => navigate("/help")}>
              Need Help?
            </button>
            <button style={styles.logoutBtn} onClick={logout}>
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>

        <div style={styles.content}>
          <div style={styles.topCard}>
            <h1 style={styles.title}>My Account</h1>
            <p style={styles.subtitle}>
              Manage your subscription, orders and delivery details.
            </p>
          </div>

          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <h2>{orders.length}</h2>
              <p>Total Orders</p>
            </div>

            <div style={styles.statCard}>
              <h2>{isLoggedIn ? subscriptions.length : 0}</h2>
              <p>Active Subscriptions</p>
            </div>

            <div style={styles.statCard}>
              <h2>{"\u20B9"}{isLoggedIn ? totalSavings : 0}</h2>
              <p>Total Savings</p>
            </div>
          </div>

          <div style={styles.orderCard}>
            <h2 style={styles.sectionTitle}>Recent Subscription</h2>

            {recentSubscription ? (
              <div style={styles.orderBox}>
                <div>
                  <h3>{recentSubscription.name}</h3>
                  <p>{getPlanLabel(recentSubscription.plan)}</p>
                  <p style={styles.delivery}>
                    Next Delivery: {recentSubscription.nextDelivery}
                  </p>
                </div>

                <button
                  style={styles.manageBtn}
                  onClick={() => {
                    localStorage.setItem(
                      "buyNow",
                      JSON.stringify(recentSubscription)
                    );
                    localStorage.setItem(
                      "subscriptionManageMode",
                      "true"
                    );
                    navigate("/subscription-schedule", {
                      state: {
                        showDeliveryOptions: true,
                        mode: "manage"
                      }
                    });
                  }}
                >
                  Manage
                </button>
              </div>
            ) : (
              <div style={styles.emptySubscription}>
                No recent subscription yet.
              </div>
            )}
          </div>
        </div>
      </div>

      <UserFooter />
    </div>
  );
};

export default UserProfile;

const formatDisplayName = (value) => {
  const cleanName = (value || "")
    .replace(/[0-9]/g, "")
    .trim();

  if (!cleanName) return value || "";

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

const getSubscriptionIdentity = (item) =>
  `${String(item?.productId || item?.name || "").toLowerCase()}::${String(
    item?.plan || ""
  ).toLowerCase()}`;

const getUniqueSubscriptions = (items) => {
  const unique = new Map();

  items.forEach((item) => {
    unique.set(getSubscriptionIdentity(item), item);
  });

  return Array.from(unique.values());
};

const getPlanLabel = (plan) => {
  if (plan === "monthly") return "Monthly Subscription";
  if (plan === "quarterly") return "Quarterly Subscription";
  if (plan === "yearly") return "Yearly Subscription";
  return "Subscription";
};

const styles = {
  page: {
    background: "#f5f5f5",
    minHeight: "100vh"
  },

  container: {
    display: "flex",
    gap: "30px",
    padding: "30px"
  },

  sidebar: {
    width: "300px"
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
    fontSize: "28px",
    marginBottom: "8px"
  },

  signInBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "14px 34px",
    borderRadius: "14px",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "14px"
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
    padding: "16px",
    borderRadius: "14px",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer"
  },

  helpBtn: {
    background: "#f9fafb",
    color: "#111",
    border: "none",
    padding: "16px",
    borderRadius: "14px",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "10px",
    display: "flex",
    alignItems: "center",
    gap: "12px"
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
    cursor: "pointer"
  },

  content: {
    flex: 1
  },

  topCard: {
    background: "#fff",
    borderRadius: "24px",
    padding: "35px",
    marginBottom: "25px"
  },

  title: {
    fontSize: "46px",
    marginBottom: "10px"
  },

  subtitle: {
    color: "#666",
    fontSize: "16px"
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginBottom: "25px"
  },

  statCard: {
    background: "#fff",
    borderRadius: "20px",
    padding: "30px",
    textAlign: "center"
  },

  orderCard: {
    background: "#fff",
    borderRadius: "24px",
    padding: "30px"
  },

  sectionTitle: {
    marginBottom: "20px"
  },

  orderBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#f9fafb",
    padding: "20px",
    borderRadius: "18px"
  },

  delivery: {
    color: "#f59e0b",
    marginTop: "10px"
  },

  manageBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "14px 22px",
    borderRadius: "14px",
    fontWeight: "700",
    cursor: "pointer"
  },

  emptySubscription: {
    background: "#f9fafb",
    padding: "24px",
    borderRadius: "18px",
    color: "#666"
  }
};
