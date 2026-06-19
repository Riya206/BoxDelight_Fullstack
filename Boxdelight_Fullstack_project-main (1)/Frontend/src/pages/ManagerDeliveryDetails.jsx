import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import ManagerOperationsLayout, { managerPanelStyles as panel } from "../components/ManagerOperationsLayout";

const steps = ["Ordered", "Confirmed", "Shipped", "Out For Delivery", "Delivered"];

const normalize = (value) => (value || "Ordered").replaceAll("_", " ").toLowerCase();
const titleCase = (value) => normalize(value).replace(/\b\w/g, (letter) => letter.toUpperCase());

const ManagerDeliveryDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/admin/orders")
      .then((response) => setOrders(response.data || []))
      .catch(() => setOrders([]));
  }, []);

  const order = useMemo(
    () => orders.find((item) => String(item.id || item._id || item.orderId) === String(orderId)),
    [orders, orderId]
  );

  if (!order) {
    return (
      <ManagerOperationsLayout active="Deliveries" title="Delivery Details" subtitle="Selected shipment information.">
        <section style={panel.card}>
          <p style={panel.muted}>Delivery not found.</p>
          <button style={panel.button} onClick={() => navigate("/manager-deliveries")}>
            Back to Deliveries
          </button>
        </section>
      </ManagerOperationsLayout>
    );
  }

  const email = order.customerEmail || order.email || "customer@boxdelight.com";
  const customerName =
    order.customerName ||
    order.name ||
    email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  const status = titleCase(order.paymentStatus || order.status);
  const currentIndex = Math.max(0, steps.findIndex((step) => normalize(step) === normalize(status)));
  const subscription = order.subscription || order.subscriptionType || order.plan || "Regular Buy";

  return (
    <ManagerOperationsLayout active="Deliveries" title="Delivery Details" subtitle={`Order #${String(order.id || orderId).slice(-8)}`}>
      <section style={styles.grid}>
        <div style={panel.card}>
          <span style={panel.badge}>{status}</span>
          <h2 style={styles.boxTitle}>{order.boxName || order.product || order.productName || "BoxDelight Box"}</h2>
          <p style={panel.muted}>Customer: {customerName}</p>
          <p style={panel.muted}>Email: {email}</p>
          <p style={panel.muted}>Phone: {order.phone || order.customerPhone || "Not provided"}</p>
          <p style={styles.amount}>Rs.{order.amount || order.totalAmount || order.total || 0}</p>
        </div>

        <div style={panel.card}>
          <h3 style={styles.sectionTitle}>Delivery Summary</h3>
          <p>Customer ID: CUS-{String(email.length + 100).padStart(3, "0")}</p>
          <p>Purchase Type: {subscription}</p>
          <p>Quantity: {order.quantity || 1}</p>
          <p>Address: {order.address || order.deliveryAddress || "Address not added"}</p>
        </div>
      </section>

      <section style={{ ...panel.card, marginTop: 18 }}>
        <h3 style={styles.sectionTitle}>Delivery Progress</h3>
        <div style={styles.timeline}>
          {steps.map((step, index) => {
            const complete = index <= currentIndex;
            return (
              <div key={step} style={styles.step}>
                <span style={complete ? styles.doneDot : styles.emptyDot}>{complete ? "✓" : ""}</span>
                <div>
                  <strong style={complete ? styles.doneText : styles.pendingText}>{step}</strong>
                  <p style={panel.muted}>{complete ? "Updated by manager" : "Waiting for update"}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </ManagerOperationsLayout>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 },
  boxTitle: { margin: "16px 0 8px" },
  amount: { margin: "18px 0 0", fontSize: 24, fontWeight: 800 },
  sectionTitle: { margin: "0 0 14px" },
  timeline: { display: "grid", gap: 20 },
  step: { display: "flex", gap: 16, alignItems: "flex-start" },
  doneDot: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: "#f59e0b",
    color: "#fff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    flexShrink: 0,
  },
  emptyDot: {
    width: 24,
    height: 24,
    borderRadius: "50%",
    border: "3px solid #d1d5db",
    display: "inline-flex",
    flexShrink: 0,
  },
  doneText: { color: "#f59e0b" },
  pendingText: { color: "#6b7280" },
};

export default ManagerDeliveryDetails;
