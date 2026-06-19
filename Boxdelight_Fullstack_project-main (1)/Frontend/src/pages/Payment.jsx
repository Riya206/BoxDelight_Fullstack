import React, { useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import { resolveProductImage } from "../utils/productImage";

const formatDeliveryAddress = (address) => {
  if (!address) return "";

  return (
    address.fullAddress ||
    address.address ||
    [
      address.house,
      address.area,
      address.city,
      address.state,
      address.pincode
    ]
      .filter(Boolean)
      .join(", ")
  );
};

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const product = location.state?.product;
  const address = location.state?.address;

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (!product) {
    return <h2>No product selected</h2>;
  }

  const displayQuantity = Number(product.quantity) || 1;
  const total =
    product.finalAmount ?? product.price * displayQuantity;

  const saveSuccessfulOrder = async (response) => {
    const user = JSON.parse(localStorage.getItem("user"));

    const savedOrderResponse = await axios.post("http://localhost:8080/orders", {
      customerEmail: user.email,
      boxName: product.name,
      amount: total,
      paymentId: response.razorpay_payment_id,
      customerName: address?.name || user?.name || "",
      phone: address?.phone || "",
      deliveryAddress: formatDeliveryAddress(address),
      address: formatDeliveryAddress(address)
    });

    localStorage.setItem(
      `orderPlan:${user.email}:${product.name}:${total}`,
      product.plan || "regular"
    );

    if (user?.email && product.discountAmount) {
      const savingsKey = `orderSavings:${user.email}`;
      const currentSavings =
        Number(localStorage.getItem(savingsKey)) || 0;

      localStorage.setItem(
        savingsKey,
        String(currentSavings + Number(product.discountAmount))
      );
    }

    localStorage.setItem(
      "orderSuccessProduct",
      JSON.stringify(product)
    );
    localStorage.setItem(
      "orderSuccessOrder",
      JSON.stringify(savedOrderResponse.data || {})
    );

    if (user?.email) {
      const successAddress =
        address ||
        JSON.parse(
          localStorage.getItem(`checkoutAddress:${user.email}`) || "null"
        );

      if (successAddress) {
        localStorage.setItem(
          `orderSuccessAddress:${user.email}`,
          JSON.stringify(successAddress)
        );
      } else {
        localStorage.removeItem(`orderSuccessAddress:${user.email}`);
      }
    }
  };

  const handlePayment = () => {
    const options = {
      key: "rzp_test_Su398yc0pdHcOv",
      amount: total * 100,
      currency: "INR",
      name: "BoxDelight",
      description: product.name,
      handler: async (response) => {
        try {
          await saveSuccessfulOrder(response);
          alert("Payment successful");
          localStorage.removeItem("buyNow");
          localStorage.removeItem("cart");
          navigate("/OrderSuccess", { replace: true });
        } catch (error) {
          console.log(error);
          alert("Order Failed");
        }
      },
      theme: {
        color: "#f59e0b"
      }
    };

    const razor = new window.Razorpay(options);
    razor.open();
  };

  return (
    <>
      <ShopNavbar />

      <div style={styles.container}>
        <section style={styles.checkoutCard}>
          <div style={styles.cardHeader}>
            <div>
              <h2 style={styles.checkoutTitle}>Checkout</h2>
              <p style={styles.checkoutSub}>Secure payment for your box</p>
            </div>
            <div style={styles.totalPill}>
              <span style={styles.savedText}>
                {product.discountAmount
                  ? `₹${product.discountAmount} saved`
                  : "1 item"}
              </span>
              <strong>₹{total}</strong>
            </div>
          </div>

          <div style={styles.shippingStrip}>
            Free Shipping on Orders Above ₹499
          </div>

          <div style={styles.productCard}>
            <h3 style={styles.productTitle}>Product Details</h3>
          <div style={styles.productBox}>
            <img
              src={resolveProductImage(product.image)}
              alt={product.name}
              style={styles.productImage}
            />

            <div>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.price}>{"\u20B9"}{total}</p>
              <p style={styles.meta}>Qty: {displayQuantity}</p>
              <p style={styles.meta}>Subscription: {product.plan || "regular"}</p>

              {product.discountAmount && (
                <p style={styles.saving}>
                  Saved {"\u20B9"}{product.discountAmount} (
                  {product.discountPercent}%)
                </p>
              )}
            </div>
          </div>
          </div>

          <div style={styles.loginBox}>
            <p style={styles.loginTitle}>Ready to pay</p>
            <p style={styles.loginText}>
              Click pay to continue with Razorpay secure checkout.
            </p>
          </div>

          <button style={styles.continueBtn} onClick={handlePayment}>
            Pay {"\u20B9"}{total}
          </button>
        </section>
      </div>
    </>
  );
};

const styles = {
  container: {
    background: "#f3f3f3",
    minHeight: "100vh",
    padding: "28px 20px 44px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start"
  },

  checkoutCard: {
    width: "460px",
    maxWidth: "100%",
    background: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 18px 45px rgba(0,0,0,0.12)",
    border: "1px solid #ececec"
  },

  cardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    padding: "18px 20px",
    background: "#fff"
  },

  checkoutTitle: {
    margin: 0,
    fontSize: "24px"
  },

  checkoutSub: {
    margin: "4px 0 0",
    color: "#555",
    fontSize: "13px",
    fontWeight: "700"
  },

  totalPill: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "2px",
    color: "#111",
    whiteSpace: "nowrap"
  },

  savedText: {
    background: "#dcfce7",
    color: "#15803d",
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: "12px",
    fontWeight: "800"
  },

  shippingStrip: {
    background: "#fff7ed",
    color: "#b45309",
    textAlign: "center",
    padding: "11px 14px",
    fontWeight: "800",
    fontSize: "14px",
    borderTop: "1px solid #fed7aa",
    borderBottom: "1px solid #fed7aa"
  },

  productCard: {
    background: "#fff",
    margin: "14px",
    borderRadius: "12px",
    padding: "14px",
    border: "1px solid #eee"
  },

  productTitle: {
    margin: "0 0 14px",
    fontSize: "18px"
  },

  productBox: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
    background: "#fff8ed",
    padding: "14px",
    borderRadius: "10px"
  },

  productImage: {
    width: "92px",
    height: "92px",
    objectFit: "contain",
    borderRadius: "10px",
    background: "#fff"
  },

  productName: {
    margin: "0 0 8px",
    fontSize: "16px"
  },

  price: {
    color: "#f59e0b",
    fontWeight: "bold",
    fontSize: "20px",
    margin: "0 0 8px"
  },

  meta: {
    margin: "5px 0",
    color: "#333",
    fontSize: "13px"
  },

  saving: {
    color: "#16a34a",
    fontWeight: "700",
    margin: "8px 0 0",
    fontSize: "13px"
  },

  loginBox: {
    margin: "0 14px 14px",
    padding: "14px",
    border: "1px solid #eee",
    borderRadius: "12px",
    background: "#fff"
  },

  loginTitle: {
    margin: "0 0 6px",
    fontWeight: "800",
    color: "#111"
  },

  loginText: {
    margin: 0,
    color: "#666",
    fontSize: "13px"
  },

  continueBtn: {
    width: "calc(100% - 28px)",
    margin: "0 14px 16px",
    display: "block",
    padding: "15px",
    background: "#f59e0b",
    border: "none",
    borderRadius: "10px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#fff",
    cursor: "pointer",
    boxShadow: "0 8px 22px rgba(245,158,11,0.28)"
  }
};

export default Payment;
