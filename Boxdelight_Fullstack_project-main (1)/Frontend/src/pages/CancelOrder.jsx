import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";

const reasons = [
  "Ordered by mistake",
  "Need to change the delivery address",
  "Found another product",
  "Delivery is taking too long",
  "Other"
];

const CancelOrder = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order || {};
  const [reason, setReason] = useState("");
  const [otherReason, setOtherReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCancel = async () => {
    if (!reason || (reason === "Other" && !otherReason.trim())) {
      alert("Please select a cancellation reason");
      return;
    }

    if (!order?.id) {
      alert("Order details are missing. Please open the order again.");
      return;
    }

    try {
      setSubmitting(true);
      await axios.put(
        `http://localhost:8080/admin/orders/${order.id}/status`,
        null,
        { params: { status: "CANCELLED" } }
      );
      alert("Order cancelled successfully");
      navigate("/orders");
    } catch (error) {
      console.log(error);
      const message =
        typeof error.response?.data === "string"
          ? error.response.data
          : error.response?.data?.message;

      alert(message || "Unable to cancel this order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.page}>
      <ShopNavbar />
      <div style={styles.layout}>
        <AccountDashboard />
        <main style={styles.container}>
          <h1 style={styles.title}>Cancel Order</h1>
          <p style={styles.subtitle}>
            Tell us why you want to cancel {order.boxName || "this order"}.
          </p>

          <section style={styles.card}>
            {reasons.map((item) => (
              <label key={item} style={styles.reasonRow}>
                <input
                  type="radio"
                  name="cancelReason"
                  checked={reason === item}
                  onChange={() => setReason(item)}
                />
                <span>{item}</span>
              </label>
            ))}

            {reason === "Other" && (
              <textarea
                style={styles.textarea}
                value={otherReason}
                onChange={(event) => setOtherReason(event.target.value)}
                placeholder="Enter your reason"
              />
            )}

            <div style={styles.actions}>
              <button style={styles.keepBtn} onClick={() => navigate(-1)}>
                Keep Order
              </button>
              <button
                style={styles.cancelBtn}
                onClick={handleCancel}
                disabled={submitting}
              >
                {submitting ? "Cancelling..." : "Cancel Order"}
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f5f5f5" },
  layout: { display: "flex", gap: "30px", padding: "40px", alignItems: "flex-start" },
  container: { flex: 1, minWidth: 0 },
  title: { fontSize: "46px", margin: "0 0 10px" },
  subtitle: { color: "#666", fontSize: "17px", margin: "0 0 26px" },
  card: { background: "#fff", borderRadius: "20px", padding: "28px", maxWidth: "780px", boxShadow: "0 4px 14px rgba(0,0,0,0.06)" },
  reasonRow: { display: "flex", alignItems: "center", gap: "14px", padding: "16px", borderBottom: "1px solid #eee", cursor: "pointer", fontSize: "17px" },
  textarea: { width: "100%", minHeight: "120px", boxSizing: "border-box", padding: "14px", border: "1px solid #ddd", borderRadius: "12px", marginTop: "18px", resize: "vertical" },
  actions: { display: "flex", justifyContent: "flex-end", gap: "14px", marginTop: "24px" },
  keepBtn: { border: "1px solid #ddd", background: "#fff", padding: "13px 20px", borderRadius: "12px", cursor: "pointer", fontWeight: "800" },
  cancelBtn: { border: "none", background: "#f59e0b", color: "#fff", padding: "13px 20px", borderRadius: "12px", cursor: "pointer", fontWeight: "800" }
};

export default CancelOrder;
