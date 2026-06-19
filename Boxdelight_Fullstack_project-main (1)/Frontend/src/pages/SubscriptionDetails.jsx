import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaCheckCircle, FaTimes } from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import { resolveProductImage } from "../utils/productImage";
import box1 from "../assets/box1.png";

const planLabels = {
  monthly: "Monthly Subscription",
  quarterly: "Quarterly Subscription",
  yearly: "Yearly Subscription"
};

const SubscriptionDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const subscription =
    location.state?.subscription ||
    JSON.parse(localStorage.getItem("buyNow")) ||
    {};
  const imageSource = getImageSource(subscription.image);

  if (!subscription.name) {
    return (
      <div style={styles.page}>
        <ShopNavbar />
        <div style={styles.emptyState}>
          <h1>No subscription selected</h1>
          <button style={styles.primaryBtn} onClick={() => navigate("/subscriptions")}>
            View My Subscriptions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <div style={styles.layout}>
        <main style={styles.container}>
          <div style={styles.headingRow}>
            <div>
              <p style={styles.eyebrow}>ACTIVE SUBSCRIPTION</p>
              <h1 style={styles.title}>Subscription Details</h1>
              <p style={styles.subtitle}>
                Your selected box is now part of your subscription.
              </p>
            </div>

            <span style={styles.activeBadge}>
              <FaCheckCircle /> Active
            </span>
          </div>

          <section style={styles.subscriptionCard}>
            <div style={styles.imageWrap}>
              <img
                src={imageSource}
                alt={subscription.name}
                style={styles.image}
                onError={(event) => {
                  event.currentTarget.src = box1;
                }}
              />
            </div>

            <div style={styles.details}>
              <p style={styles.boxLabel}>BoxDelight</p>
              <h2 style={styles.name}>{subscription.name}</h2>
              <p style={styles.plan}>
                {planLabels[subscription.plan] || subscription.plan}
              </p>

              <div style={styles.infoGrid}>
                <div style={styles.infoItem}>
                  <span>Price per box</span>
                  <strong>{"\u20B9"}{subscription.price}</strong>
                </div>
                <div style={styles.infoItem}>
                  <span>Quantity</span>
                  <strong>{subscription.quantity || 1}</strong>
                </div>
                <div style={styles.infoItem}>
                  <span>Next delivery</span>
                  <strong style={styles.deliveryValue}>
                    <FaCalendarAlt /> {subscription.nextDelivery}
                  </strong>
                </div>
              </div>

              {subscription.customizedItems?.length > 0 && (
                <div style={styles.customizedSection}>
                  <h3 style={styles.customizedTitle}>Customized Products</h3>
                  <div style={styles.customizedGrid}>
                    {subscription.customizedItems.map((item, index) => (
                      <div key={`${item.title}-${index}`} style={styles.customizedItem}>
                        <span>{item.title}</span>
                        <strong>{item.selected}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={styles.actionRow}>
                <button
                  type="button"
                  style={styles.cancelBtn}
                  onClick={() =>
                    navigate("/cancel-subscription", {
                      state: { subscription }
                    })
                  }
                >
                  <FaTimes /> Cancel Subscription
                </button>
                <button
                  type="button"
                  style={styles.checkoutBtn}
                  onClick={() => {
                    localStorage.setItem("buyNow", JSON.stringify(subscription));
                    navigate("/checkout", { state: { product: subscription } });
                  }}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

const getImageSource = (image) => {
  return resolveProductImage(image, box1);
};

const styles = {
  page: { minHeight: "100vh", background: "#f5f5f5" },
  layout: { width: "100%", padding: "38px 42px 54px", boxSizing: "border-box" },
  container: { width: "100%", minWidth: 0 },
  headingRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "24px", marginBottom: "28px" },
  eyebrow: { color: "#b45309", fontWeight: "800", fontSize: "13px", margin: "0 0 8px" },
  title: { fontSize: "46px", margin: "0 0 8px" },
  subtitle: { color: "#666", fontSize: "17px", margin: 0 },
  activeBadge: { display: "inline-flex", alignItems: "center", gap: "8px", background: "#ecfdf5", color: "#047857", padding: "11px 16px", borderRadius: "8px", fontWeight: "800" },
  subscriptionCard: { width: "100%", background: "#fff", borderRadius: "8px", padding: "30px", boxSizing: "border-box", boxShadow: "0 5px 18px rgba(0,0,0,0.06)", display: "grid", gridTemplateColumns: "minmax(340px, 470px) 1fr", gap: "40px", alignItems: "center" },
  imageWrap: { background: "#fafafa", border: "1px solid #eee", borderRadius: "8px", minHeight: "390px", display: "flex", alignItems: "center", justifyContent: "center", padding: "22px" },
  image: { width: "100%", maxHeight: "370px", objectFit: "contain" },
  details: { minWidth: 0 },
  boxLabel: { display: "inline-block", background: "#fff7ed", color: "#b45309", padding: "6px 10px", borderRadius: "6px", fontWeight: "800", margin: "0 0 12px" },
  name: { fontSize: "34px", margin: "0 0 8px" },
  plan: { color: "#666", fontSize: "18px", margin: "0 0 26px" },
  infoGrid: { display: "grid", gridTemplateColumns: "repeat(3, minmax(150px, 1fr))", gap: "12px", marginBottom: "26px" },
  infoItem: { border: "1px solid #eee", borderRadius: "8px", padding: "16px", display: "flex", flexDirection: "column", gap: "8px", color: "#666" },
  deliveryValue: { display: "flex", alignItems: "center", gap: "7px", color: "#111" },
  customizedSection: { borderTop: "1px solid #eee", paddingTop: "22px", marginBottom: "24px" },
  customizedTitle: { margin: "0 0 14px", fontSize: "22px" },
  customizedGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(180px, 1fr))", gap: "10px" },
  customizedItem: { background: "#fafafa", borderRadius: "6px", padding: "12px", display: "flex", flexDirection: "column", gap: "5px", color: "#666" },
  cancelBtn: { border: "1px solid #ef4444", background: "#fff", color: "#dc2626", padding: "13px 18px", borderRadius: "8px", fontFamily: "inherit", fontSize: "16px", fontWeight: "800", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "9px" },
  actionRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", flexWrap: "wrap" },
  checkoutBtn: { border: "none", background: "#f59e0b", color: "#fff", padding: "14px 22px", borderRadius: "8px", fontFamily: "inherit", fontSize: "16px", fontWeight: "800", cursor: "pointer" },
  emptyState: { padding: "70px 40px", textAlign: "center" },
  primaryBtn: { border: "none", background: "#f59e0b", color: "#fff", padding: "13px 20px", borderRadius: "8px", fontWeight: "800", cursor: "pointer" }
};

export default SubscriptionDetails;
