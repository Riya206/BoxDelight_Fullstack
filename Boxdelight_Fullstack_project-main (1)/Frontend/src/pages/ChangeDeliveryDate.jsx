import React, { useState } from "react";
import ShopNavbar from "../components/ShopNavbar";
import { useNavigate } from "react-router-dom";
import { saveSubscriptionUpdate } from "../utils/subscriptionUpdates";
const ChangeDeliveryDate = () => {

  const [date, setDate] = useState("");
  const navigate = useNavigate();
  return (

    <div style={styles.page}>

      <ShopNavbar />

      <div style={styles.container}>

        <h1 style={styles.title}>
          Change Delivery Date
        </h1>

        <p style={styles.subtitle}>
          Select a new delivery date
          for your subscription box.
        </p>

        <div style={styles.card}>

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
            style={styles.input}
          />

          <button

  style={{
    ...styles.btn,

    opacity:
      !date ? 0.5 : 1,

    cursor:
      !date
        ? "not-allowed"
        : "pointer"
  }}

  disabled={!date}

  onClick={() => {

    localStorage.setItem(
      "newDeliveryDate",
      date
    );

    saveSubscriptionUpdate({
      action: "DATE_CHANGED",
      subscription: JSON.parse(localStorage.getItem("buyNow") || "{}"),
      details: { changedDeliveryDate: date }
    });

    navigate(
      "/subscription-schedule"
    );

  }}
>
  Save New Date
</button>

        </div>

      </div>

    </div>
  );
};

export default ChangeDeliveryDate;

const styles = {
  page: {
    background: "#f5f5f5",
    minHeight: "100vh"
  },

  container: {
    padding: "40px"
  },

  title: {
    fontSize: "42px"
  },

  subtitle: {
    color: "#666",
    marginBottom: "30px"
  },

  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "20px",
    maxWidth: "500px"
  },

  input: {
    width: "100%",
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    fontSize: "16px",
    marginBottom: "20px"
  },

  btn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "16px 24px",
    borderRadius: "16px",
    fontWeight: "700",
    cursor: "pointer"
  }
};
