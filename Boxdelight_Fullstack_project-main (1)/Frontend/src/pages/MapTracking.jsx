import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarkerAlt } from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";

const MapTracking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order || {};
  const address = JSON.parse(localStorage.getItem("address")) || {};
  const addressText = [
    address.house,
    address.area,
    address.city,
    address.state,
    address.pincode
  ]
    .filter(Boolean)
    .join(", ");
  const mapQuery = encodeURIComponent(addressText || "Chennai, Tamil Nadu");

  return (
    <div style={styles.page}>
      <ShopNavbar />
      <div style={styles.layout}>
        <AccountDashboard />
        <main style={styles.container}>
          <button style={styles.backBtn} onClick={() => navigate(-1)}>
            <FaArrowLeft />
            Live Order Tracking
          </button>

          <div style={styles.mapCard}>
            <iframe
              title="Delivery location map"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              style={styles.map}
              loading="lazy"
            />

            <div style={styles.infoBar}>
              <FaMapMarkerAlt style={styles.pin} />
              <div>
                <h2 style={styles.title}>{order.boxName || "Your BoxDelight order"}</h2>
                <p style={styles.text}>
                  {addressText || "Add a delivery address to view its map location."}
                </p>
              </div>
              <span style={styles.status}>
                {formatStatus(order.paymentStatus)}
              </span>
            </div>
          </div>
        </main>
      </div>
      <UserFooter />
    </div>
  );
};

const formatStatus = (status) =>
  String(status || "Order Placed")
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const styles = {
  page: { minHeight: "100vh", background: "#f5f5f5" },
  layout: { display: "flex", gap: "30px", padding: "40px", alignItems: "flex-start" },
  container: { flex: 1, minWidth: 0 },
  backBtn: { border: "none", background: "transparent", display: "inline-flex", alignItems: "center", gap: "14px", fontSize: "28px", fontWeight: "800", cursor: "pointer", marginBottom: "24px" },
  mapCard: { background: "#fff", borderRadius: "20px", padding: "18px", boxShadow: "0 4px 14px rgba(0,0,0,0.07)" },
  map: { width: "100%", height: "520px", border: 0, borderRadius: "14px" },
  infoBar: { display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "18px", alignItems: "center", padding: "20px 8px 4px" },
  pin: { color: "#f59e0b", fontSize: "30px" },
  title: { margin: "0 0 6px", fontSize: "24px" },
  text: { margin: 0, color: "#666", lineHeight: 1.5 },
  status: { background: "#fff7ed", color: "#b45309", border: "1px solid #f59e0b", padding: "10px 16px", borderRadius: "999px", fontWeight: "800" }
};

export default MapTracking;
