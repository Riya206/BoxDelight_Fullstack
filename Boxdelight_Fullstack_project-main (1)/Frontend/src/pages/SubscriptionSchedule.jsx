import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";
const SubscriptionSchedule = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const isManageMode =
    location.state?.mode === "manage" ||
    location.state?.showDeliveryOptions === true ||
    localStorage.getItem("subscriptionManageMode") === "true";

  const item =
    JSON.parse(localStorage.getItem("buyNow")) || {};
console.log(item);
  const plan = item?.plan || "regular";

  const getUpcomingDeliveryDate = () => {

    const today = new Date();
    const date = new Date(today);

    let interval = 1;

    if (plan === "regular") {
      date.setDate(today.getDate() + 5);
      return date;
    }

    if (plan === "monthly") {
      interval = 1;
    }

    if (plan === "quarterly") {
      interval = 3;
    }

    if (plan === "yearly") {
      interval = 12;
    }

    date.setMonth(today.getMonth() + interval);

    return date;
  };

  const deliveryDates = [getUpcomingDeliveryDate()];

  const handleContinue = () => {

    localStorage.setItem(
      "deliveryDates",
      JSON.stringify(deliveryDates)
    );

    if (plan !== "regular" && !isManageMode) {
      const user =
        JSON.parse(localStorage.getItem("user"));
      const subscriptionKey =
        `subscriptions:${user?.email || "guest"}`;
      const existing =
        JSON.parse(localStorage.getItem(subscriptionKey)) || [];
      const subscription = {
        id: `${item?.name || "subscription"}-${Date.now()}`,
        name: item?.name,
        plan,
        price: item?.price,
        nextDelivery: getUpcomingDeliveryDate().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }),
        image: item?.image,
        quantity: item?.quantity || 1,
        customizedItems: item?.customizedItems || []
      };
      const subscriptionIdentity = (value) =>
        `${String(value?.productId || value?.name || "").toLowerCase()}::${String(
          value?.plan || ""
        ).toLowerCase()}`;
      const alreadySaved = existing.some(
        (value) => subscriptionIdentity(value) === subscriptionIdentity(subscription)
      );

      if (!alreadySaved) {
        localStorage.setItem(
          subscriptionKey,
          JSON.stringify([...existing, subscription])
        );
      }
    }

    navigate("/checkout");
  };
const isPaused =
  localStorage.getItem(
    "subscriptionPaused"
  ) === "true";

const resumeDate =
  localStorage.getItem(
    "resumeDate"
  );
  const updatedDate =
  localStorage.getItem(
    "newDeliveryDate"
  );
  const isSkipped =
  localStorage.getItem(
    "skipDelivery"
  ) === "true";
  return (

  <div style={styles.page}>
<ShopNavbar />

    <div
      style={{
        ...styles.accountLayout,
        ...(!isManageMode ? styles.purchaseLayout : {})
      }}
    >
      {isManageMode && <AccountDashboard />}

    <div style={styles.container}>

      <h1 style={styles.heading}>
        Subscription Delivery Schedule
      </h1>

      <p style={styles.subText}>
        Your next subscription delivery
      </p>

      {/* SUMMARY */}
      {isManageMode && (
      <div style={styles.summary}>

        <div style={styles.summaryCard}>

          <h3>Price per box</h3>

          <h1 style={styles.priceBig}>
            ₹{item?.price}
          </h1>

          <p>
            {plan === "monthly" &&
              "Monthly Subscription"}

            {plan === "quarterly" &&
              "Quarterly Subscription"}

            {plan === "yearly" &&
              "Yearly Subscription"}

            {plan === "regular" &&
              "Regular Purchase"}
          </p>

        </div>

        <div style={styles.summaryCard}>

          <h3>You Save</h3>

          <h1 style={styles.orangeText}>

            {plan === "monthly" && "₹0"}

            {plan === "quarterly" && "₹150"}

            {plan === "yearly" && "₹1200"}

          </h1>

          <p>Subscription savings</p>

        </div>

        <div style={styles.summaryCard}>
{
  isPaused && (

    <div style={styles.pausedBox}>

      <h3 style={styles.pausedTitle}>
        Subscription Paused
      </h3>

      <p style={styles.pausedText}>
        Your subscription is currently paused.
      </p>

      <p style={styles.pausedDate}>
        Resume Date:
        {" "}
        {resumeDate || "Not selected"}
      </p>

      <button
        style={styles.resumeBtn}

        onClick={() => {

          localStorage.removeItem(
            "subscriptionPaused"
          );

          localStorage.removeItem(
            "resumeDate"
          );

          window.location.reload();

        }}
      >
        Resume Subscription
      </button>

    </div>

  )
}
          <h3>Charged every</h3>

          <h1 style={styles.priceBig}>

            {plan === "monthly" &&
              "Every 1 Month"}

            {plan === "quarterly" &&
              "Every 3 Months"}

            {plan === "yearly" &&
              "Every 12 Months"}

            {plan === "regular" &&
              "One Time Purchase"}

          </h1>

          <p>
            Auto-renew subscription
          </p>

        </div>

      </div>
      )}

      {/* CANCEL */}
      {isManageMode && (
      <div style={styles.subscriptionActions}>

        <button
          style={styles.mainCancelBtn}
          onClick={() =>
            navigate("/cancel-subscription")
          }
        >
          Cancel Entire Subscription
        </button>

      </div>
      )}

      {/* TIMELINE */}
      <div style={styles.timelineBox}>

        <h2 style={styles.timelineTitle}>
          DELIVERY TIMELINE
        </h2>

        {deliveryDates.map((date, index) => (

          <div
            key={index}
            style={styles.timelineWrapper}
          >

            {/* LEFT */}
            <div style={styles.timelineLeft}>

              <div style={styles.circle}>
                {index + 1}
              </div>

              <div style={styles.content}>

               <h3>

  {
    updatedDate

      ? new Date(
          updatedDate
        ).toDateString()

      : date.toDateString()
  }

</h3>
               <div style={styles.statusRow}>

  <span
    style={{
      ...styles.statusBadge,

      background: "#fef3c7",

      color: "#b45309"
    }}
  >

    Upcoming

  </span>

</div>

<p style={styles.dispatch}>

  {item?.name} scheduled

</p>

                <p style={styles.price}>
                  Charged ₹{item?.price}
                </p>

                <div style={styles.tags}>

                  {item?.items?.map(
                    (product, i) => (

                      <span
                        key={i}
                        style={styles.tag}
                      >
                        {product}
                      </span>

                    )
                  )}

                </div>

              </div>

            </div>

            {isManageMode && (
    <div style={styles.optionsBox}>

      <h3 style={styles.optionsTitle}>
        Delivery Options
      </h3>

      <button
        style={styles.optionBtn}
        onClick={() =>
          navigate("/change-delivery-date")
        }
      >
        Change Delivery Date
      </button>

      <button
        style={styles.optionBtn}
        onClick={() =>
          navigate("/skip-delivery")
        }
      >
        Skip This Delivery
      </button>

      <button
        style={styles.optionBtn}
        onClick={() =>
          navigate("/pause-subscription")
        }
      >
        Pause Subscription
      </button>

    </div>
            )}

          </div>

        ))}

        {/* CONTINUE */}
        {!isManageMode && (
          <button
            style={styles.continueBtn}
            onClick={handleContinue}
          >
            Continue to Checkout
          </button>
        )}

      </div>

    </div>

    </div>

    {isManageMode && <UserFooter />}

  </div>
);
};

export default SubscriptionSchedule;

const styles = {

  page: {
  background: "#f5f5f5",
  minHeight: "100vh"
},
accountLayout: {
  display: "flex",
  gap: "30px",
  padding: "40px",
  alignItems: "flex-start"
},
purchaseLayout: {
  maxWidth: "1320px",
  margin: "0 auto",
  padding: "40px 32px"
},
container: {
  flex: 1,
  minWidth: 0
},
  heading: {
    fontSize: "46px",
    fontWeight: "700",
    margin: "0 0 14px"
  },

  subText: {
    color: "#999",
    fontSize: "16px",
    margin: "0 0 18px"
  },

  summary: {
    display: "flex",
    gap: "25px",
    marginBottom: "22px"
  },

  summaryCard: {
    flex: 1,
    background: "white",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },

  priceBig: {
    fontSize: "24px",
    marginTop: "14px"
  },
subscriptionActions: {
  display: "flex",
  justifyContent: "flex-end",
  marginBottom: "18px"
},
pausedBox: {
  background: "#fff7ed",
  border: "1px solid #f59e0b",
  padding: "24px",
  borderRadius: "18px",
  marginTop: "30px",
  marginBottom: "30px"
},

pausedTitle: {
  color: "#f59e0b",
  marginBottom: "10px"
},

pausedText: {
  color: "#555",
  marginBottom: "10px"
},

pausedDate: {
  fontWeight: "600",
  marginBottom: "18px"
},

resumeBtn: {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "14px 22px",
  borderRadius: "14px",
  cursor: "pointer",
  fontWeight: "700"
},
mainCancelBtn: {
background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "14px 28px",
  borderRadius: "12px",
  fontSize: "14px",
  fontWeight: "700",
  cursor: "pointer",
  marginBottom: "0",
  boxShadow: "0 4px 10px rgba(245,158,11,0.25)"
},
  orangeText: {
    color: "#f59e0b",
    fontSize: "24px",
    marginTop: "14px"
  },

  timelineBox: {
    marginTop: "0",
    background: "white",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.07)"
  },

  timelineTitle: {
    margin: "0 0 22px",
    fontSize: "30px"
  },

  timelineWrapper: {
    display: "flex",
    gap: "24px",
    marginBottom: "24px",
    alignItems: "stretch"
  },

  timelineLeft: {
    flex: 3,
    display: "flex",
    gap: "18px"
  },

  circle: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    background: "#f59e0b",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "18px"
  },

  content: {
    flex: 1,
    background: "#fff",
    border: "1px solid #f0f0f0",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "none"
  },

  dispatch: {
    fontSize: "24px",
    fontWeight: "700",
    marginTop: "12px"
  },

  price: {
    color: "#f59e0b",
    marginTop: "12px",
    fontSize: "18px"
  },

  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "20px"
  },

  tag: {
    background: "#f3f4f6",
    padding: "10px 16px",
    borderRadius: "20px",
    fontSize: "14px"
  },

  optionsBox: {
    flex: 1,
    background: "#fff",
    border: "1px solid #f0f0f0",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "none",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    minWidth: "320px"
  },

  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px"
  },

  optionsTitle: {
    fontSize: "22px",
    fontWeight: "700",
    margin: "0 0 8px"
  },

  topCancelBtn: {
    width: "100%",
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "22px",
  borderRadius: "0px",
  fontSize: "20px",
  fontWeight: "700",
  cursor: "pointer",
  marginTop: "30px",
  transition: "0.3s"
  },

  optionBtn: {
    background: "#f8f8f8",
    border: "1px solid #e5e5e5",
    padding: "14px 16px",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600"
  },

  continueBtn: {
    width: "420px",
    maxWidth: "90%",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
    marginTop: "8px",
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "16px",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer"
  },
  statusRow: {
  marginTop: "10px",
  marginBottom: "12px"
},

statusBadge: {
  padding: "8px 16px",
  borderRadius: "30px",
  fontSize: "14px",
  fontWeight: "700"
}
};
