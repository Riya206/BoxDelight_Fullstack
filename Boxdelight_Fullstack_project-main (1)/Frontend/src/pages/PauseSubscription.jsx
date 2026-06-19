import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import { saveSubscriptionUpdate } from "../utils/subscriptionUpdates";

const PauseSubscription = () => {
const navigate = useNavigate();
const [resumeDate, setResumeDate] =
  useState("");
  return (

    <div style={styles.page}>

      <ShopNavbar />

      <div style={styles.container}>

        <div style={styles.card}>

          <h1 style={styles.title}>
            Pause Subscription
          </h1>

          <p style={styles.text}>
            Pause your subscription
            temporarily anytime.
          </p>
<div style={styles.resumeBox}>

  <label style={styles.label}>
    Resume Subscription On
  </label>

  <input
    type="date"
    value={resumeDate}

    onChange={(e) =>
      setResumeDate(
        e.target.value
      )
    }

    style={styles.input}
  />

</div>
          <button style={styles.btn} onClick={() => {

  localStorage.setItem(
    "subscriptionPaused",
    "true"
  );

  localStorage.setItem(
    "resumeDate",
    resumeDate
  );

  saveSubscriptionUpdate({
    action: "PAUSED",
    subscription: JSON.parse(localStorage.getItem("buyNow") || "{}"),
    details: { resumeDate }
  });

  navigate(
    "/subscription-schedule"
  );

}} >
            Pause Subscription
          </button>

        </div>

      </div>

    </div>
  );
};

export default PauseSubscription;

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
resumeBox: {
  marginTop: "25px",
  marginBottom: "25px"
},

label: {
  display: "block",
  marginBottom: "10px",
  fontWeight: "600"
},

input: {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  fontSize: "16px"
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
