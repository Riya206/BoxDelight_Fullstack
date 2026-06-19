import React from "react";
import ShopNavbar from "../components/ShopNavbar";
import { useNavigate } from "react-router-dom";
import { saveSubscriptionUpdate } from "../utils/subscriptionUpdates";
const SkipDelivery = () => {
const navigate = useNavigate();
  return (

    <div style={styles.page}>

      <ShopNavbar />

      <div style={styles.container}>

        <div style={styles.card}>

          <h1 style={styles.title}>
            Skip Next Delivery
          </h1>

          <p style={styles.text}>
            Your upcoming subscription
            delivery will be skipped.
          </p>

         <button

  style={styles.btn}

  onClick={() => {

    localStorage.setItem(
      "skipDelivery",
      "true"
    );

    saveSubscriptionUpdate({
      action: "SKIPPED",
      subscription: JSON.parse(localStorage.getItem("buyNow") || "{}")
    });

    navigate(
      "/subscription-schedule"
    );

  }}
>
  Confirm Skip
</button>

        </div>

      </div>

    </div>
  );
};

export default SkipDelivery;

const styles = {
  page: {
    background: "#f5f5f5",
    minHeight: "100vh"
  },

  container: {
    padding: "40px"
  },

  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "20px",
    maxWidth: "500px"
  },

  title: {
    fontSize: "42px"
  },

  text: {
    color: "#666",
    margin: "20px 0"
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
