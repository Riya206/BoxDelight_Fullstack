import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";

const planLabels = {
  monthly: "Monthly Subscription",
  quarterly: "Quarterly Subscription",
  yearly: "Yearly Subscription"
};

const SubscriptionsPage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const subscriptionKey = `subscriptions:${user?.email || "guest"}`;
  const rawSubscriptions =
    JSON.parse(localStorage.getItem(subscriptionKey)) || [];
  const subscriptions = getUniqueSubscriptions(rawSubscriptions);

  useEffect(() => {
    if (rawSubscriptions.length !== subscriptions.length) {
      localStorage.setItem(subscriptionKey, JSON.stringify(subscriptions));
    }
  }, [rawSubscriptions.length, subscriptionKey, subscriptions]);

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <div style={styles.accountLayout}>
        <AccountDashboard />

        <div style={styles.container}>
          <h1 style={styles.title}>My Subscriptions</h1>

          <p style={styles.subtitle}>
            Manage your active subscription boxes
          </p>

          {subscriptions.length === 0 ? (
            <div style={styles.emptyState}>
              <h2>No active subscriptions</h2>
              <p>
                Subscription boxes you buy with monthly, quarterly, or yearly
                plans will appear here.
              </p>
              <button
                style={styles.shopBtn}
                onClick={() => navigate("/products")}
              >
                Browse Boxes
              </button>
            </div>
          ) : (
            <div style={styles.grid}>
              {subscriptions.map((item) => (
                <div key={item.id} style={styles.card}>
                  <h2 style={styles.name}>{item.name}</h2>

                  <p style={styles.plan}>
                    {planLabels[item.plan] || item.plan}
                  </p>

                  <p style={styles.delivery}>
                    Next Delivery: {item.nextDelivery}
                  </p>

                  <div style={styles.bottom}>
                    <h3 style={styles.price}>
                      {"\u20B9"}{item.price}
                    </h3>

                    <button
                      style={styles.manageBtn}
                      onClick={() => {
                        localStorage.setItem(
                          "buyNow",
                          JSON.stringify(item)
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
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <UserFooter />
    </div>
  );
};

export default SubscriptionsPage;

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

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f5"
  },

  container: {
    flex: 1
  },

  accountLayout: {
    display: "flex",
    gap: "30px",
    padding: "40px",
    alignItems: "flex-start"
  },

  title: {
    fontSize: "46px",
    marginBottom: "10px"
  },

  subtitle: {
    color: "#666",
    fontSize: "16px",
    marginBottom: "35px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))",
    gap: "24px"
  },

  card: {
    background: "#fff",
    borderRadius: "24px",
    padding: "28px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
  },

  name: {
    fontSize: "30px",
    marginBottom: "14px"
  },

  plan: {
    color: "#666",
    marginBottom: "12px"
  },

  delivery: {
    color: "#f59e0b",
    marginBottom: "22px"
  },

  bottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  price: {
    fontSize: "28px"
  },

  manageBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "14px",
    fontWeight: "700",
    cursor: "pointer"
  },

  emptyState: {
    background: "#fff",
    borderRadius: "24px",
    padding: "34px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    maxWidth: "620px"
  },

  shopBtn: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "12px 22px",
    fontWeight: "700",
    cursor: "pointer"
  }
};
