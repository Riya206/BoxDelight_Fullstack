import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import { saveSubscriptionUpdate } from "../utils/subscriptionUpdates";

const CancelSubscription = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const subscription =
    location.state?.subscription ||
    JSON.parse(localStorage.getItem("buyNow")) ||
    {};

  const [selectedReason, setSelectedReason] =
    useState("");

  const [otherReason, setOtherReason] =
    useState("");

  const reasons = [
    "Too expensive",
    "Found a better alternative",
    "Not satisfied with the products",
    "Taking a break",
    "Shipping issues",
    "Other"
  ];

  const handleCancel = async () => {

    if (
      !selectedReason &&
      !otherReason.trim()
    ) {
      return;
    }

    try {
      const subscriptionId = subscription.backendId || subscription.id;

      if (subscriptionId) {
        await axios.put(
          `http://localhost:8080/cancel-subscription/${subscriptionId}`
        );
      }

      const user = JSON.parse(localStorage.getItem("user")) || {};
      const subscriptionKey = `subscriptions:${user.email || "guest"}`;
      const existing =
        JSON.parse(localStorage.getItem(subscriptionKey)) || [];
      const reason =
        selectedReason === "Other"
          ? otherReason.trim()
          : selectedReason || otherReason.trim();

      saveSubscriptionUpdate({
        action: "CANCELLED",
        subscription,
        details: { reason }
      });

      localStorage.setItem(
        subscriptionKey,
        JSON.stringify(
          existing.filter(
            (item) =>
              String(item.id) !== String(subscription.id) &&
              String(item.backendId) !== String(subscriptionId)
          )
        )
      );
      localStorage.removeItem("buyNow");
      alert("Subscription cancelled successfully");
      navigate("/subscription-cancelled");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to cancel subscription"
      );
    }
  };

  return (

    <div style={styles.page}>

      <ShopNavbar />

      <div style={styles.content}>

        {/* HEADER */}
        <div style={styles.header}>

          <h1 style={styles.title}>
            Cancel Subscription
          </h1>

          <p style={styles.subtitle}>
            We're sorry to see you go.
            Please let us know why
            you're cancelling your
            subscription.
          </p>

        </div>

        {/* CARD */}
        <div style={styles.card}>

          <h3 style={styles.sectionTitle}>
            Please select your reason
          </h3>

          <div style={styles.reasonContainer}>

            {reasons.map((item, index) => (

              <label
                key={index}
                style={styles.radioRow}
              >

                <input
                  type="radio"
                  name="reason"
                  value={item}
                  checked={
                    selectedReason === item
                  }

                  onChange={(e) =>
                    setSelectedReason(
                      e.target.value
                    )
                  }
                />

                <span>{item}</span>

              </label>

            ))}

            {/* TEXTAREA */}
            <textarea
              placeholder="Type your reason here..."
              style={styles.textarea}
              value={otherReason}

              onChange={(e) =>
                setOtherReason(
                  e.target.value
                )
              }
            />

          </div>

          {/* WARNING */}
          <div style={styles.warningBox}>

            ⚠️ Note:
            By cancelling, your
            subscription will end
            immediately and you may
            lose remaining subscription
            benefits.

          </div>

          {/* BUTTONS */}
          <div style={styles.btnRow}>

            <button

              style={{
                ...styles.cancelBtn,

                opacity:
                  !selectedReason &&
                  !otherReason.trim()
                    ? 0.5
                    : 1,

                cursor:
                  !selectedReason &&
                  !otherReason.trim()
                    ? "not-allowed"
                    : "pointer"
              }}

              disabled={
                !selectedReason &&
                !otherReason.trim()
              }

              onClick={handleCancel}

              onMouseEnter={(e) =>
                e.target.style.background =
                  "#e58e00"
              }

              onMouseLeave={(e) =>
                e.target.style.background =
                  "#f59e0b"
              }
            >
              🗑 Cancel Subscription
            </button>

            <button
              style={styles.goBackBtn}

              onClick={() =>
                navigate(-1)
              }

              onMouseEnter={(e) =>
                e.target.style.background =
                  "#e58e00"
              }

              onMouseLeave={(e) =>
                e.target.style.background =
                  "#f59e0b"
              }
            >
              Go Back
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CancelSubscription;

const styles = {

  page: {
    background: "#f5f5f5",
    minHeight: "100vh"
  },

  content: {
    padding: "22px 40px 36px"
  },

  header: {
    marginBottom: "20px"
  },

  title: {
    fontSize: "46px",
    margin: "0 0 10px"
  },

  subtitle: {
    color: "#666",
    fontSize: "16px",
    margin: 0
  },

  card: {
    background: "white",
    borderRadius: "18px",
    padding: "28px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)"
  },

  sectionTitle: {
    fontSize: "24px",
    marginBottom: "20px"
  },

  reasonContainer: {
    border: "1px solid #eee",
    borderRadius: "16px",
    padding: "25px"
  },

  radioRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "18px",
    fontSize: "17px",
    color: "#444"
  },

  textarea: {
    width: "100%",
    minHeight: "120px",
    marginTop: "20px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "18px",
    fontSize: "16px",
    resize: "none",
    outline: "none",
    boxSizing: "border-box"
  },

  warningBox: {
    background: "#fff1f0",
    color: "#d4380d",
    padding: "18px",
    borderRadius: "12px",
    marginTop: "25px",
    fontSize: "15px"
  },

  btnRow: {
    display: "flex",
    gap: "18px",
    marginTop: "30px",
    flexWrap: "wrap"
  },

  cancelBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "16px 34px",
    borderRadius: "18px",
    fontSize: "17px",
    fontWeight: "700",
    boxShadow:
      "0 4px 12px rgba(245,158,11,0.25)",
    transition: "0.3s"
  },

  goBackBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "16px 34px",
    borderRadius: "18px",
    fontSize: "17px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow:
      "0 4px 12px rgba(245,158,11,0.25)",
    transition: "0.3s"
  }
};
