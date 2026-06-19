import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import { resolveProductImage } from "../utils/productImage";

const discountSequence = [50, 25, 10];

const getEstimatedDeliveryDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 5);

  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
};

const sampleAddressText =
  "arya devi karpagam college of engineering othakalmandapam coimbatore tamil nadu 641032";

const normalizeAddressText = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const isSampleAddress = (address) => {
  const text = normalizeAddressText(
    [
      address?.name,
      address?.house,
      address?.area,
      address?.city,
      address?.state,
      address?.pincode,
      address?.phone
    ].join(" ")
  );

  return (
    text === sampleAddressText ||
    text.includes("arya devi") ||
    text.includes("karpagam college of engineering") ||
    text.includes("9345724263")
  );
};

const hasValidAddress = (address) =>
  Boolean(
    address &&
      !isSampleAddress(address) &&
      address.name &&
      address.phone &&
      (address.fullAddress ||
        (address.house &&
          address.area &&
          address.pincode &&
          address.city &&
          address.state))
  );

const normalizeStoredAddress = (address) => {
  if (!address) return null;

  if (address.address && !address.house) {
    return {
      id: address.id,
      name: address.name,
      phone: address.phone,
      fullAddress: address.address
    };
  }

  return address;
};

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

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const cartItems = location.state?.cartItems;
  const product = location.state?.product;
  const buyNow = JSON.parse(localStorage.getItem("buyNow"));
  const user = JSON.parse(localStorage.getItem("user"));
  const userKey = user?.email || "guest";
  const checkoutAddressKey = `checkoutAddress:${userKey}`;
  const savedAddressesKey = `addresses:${userKey}`;

  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState(null);
  const [showForm, setShowForm] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    house: "",
    area: "",
    pincode: "",
    city: "",
    state: "",
    landmark: ""
  });

  useEffect(() => {
    if (cartItems) {
      setCart(cartItems);
      return;
    }

    if (buyNow) {
      setCart([buyNow]);
      return;
    }

    if (product) {
      setCart([product]);
      return;
    }

    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, [cartItems, product]);

  useEffect(() => {
    const checkoutSaved = normalizeStoredAddress(
      JSON.parse(localStorage.getItem(checkoutAddressKey))
    );
    const orderSaved = normalizeStoredAddress(
      JSON.parse(localStorage.getItem(`orderSuccessAddress:${userKey}`))
    );
    const savedAddresses =
      JSON.parse(localStorage.getItem(savedAddressesKey)) || [];
    const profileSaved = normalizeStoredAddress(
      savedAddresses[savedAddresses.length - 1]
    );
    const saved = checkoutSaved || orderSaved || profileSaved;

    if (saved && isSampleAddress(saved)) {
      localStorage.removeItem(checkoutAddressKey);
      setAddress(null);
      setShowForm(true);
      return;
    }

    if (hasValidAddress(saved)) {
      setAddress(saved);
      setShowForm(false);
      return;
    }

    setAddress(null);
    setShowForm(true);
  }, [checkoutAddressKey, savedAddressesKey]);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 1;
    return sum + price * quantity;
  }, 0);

  const selectedProduct = cart[0];
  const discountStepKey = `discountStep:${user?.email || "guest"}`;
  const discountStep =
    Number(localStorage.getItem(discountStepKey)) || 0;
  const discountPercent =
    discountSequence[discountStep % discountSequence.length];
  const discountAmount =
    Math.round((total * discountPercent) / 100);
  const orderTotal = Math.max(total - discountAmount, 0);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const saveAddress = () => {
    if (
      !form.name ||
      !form.phone ||
      !form.house ||
      !form.area ||
      !form.pincode ||
      !form.city ||
      !form.state
    ) {
      alert("Fill all details");
      return;
    }

    const savedAddress = { ...form };
    const displayAddress = [
      savedAddress.house,
      savedAddress.area,
      `${savedAddress.city} - ${savedAddress.pincode}`,
      savedAddress.state,
      savedAddress.landmark
    ]
      .filter(Boolean)
      .join(", ");
    const savedAddresses =
      JSON.parse(localStorage.getItem(savedAddressesKey)) || [];
    const updatedAddresses = [
      ...savedAddresses.filter(
        (item) =>
          !(
            item.name === savedAddress.name &&
            item.phone === savedAddress.phone &&
            (item.address === displayAddress ||
              item.house === savedAddress.house)
          )
      ),
      {
        id: Date.now(),
        name: savedAddress.name,
        phone: savedAddress.phone,
        address: displayAddress,
        ...savedAddress
      }
    ];

    localStorage.setItem(checkoutAddressKey, JSON.stringify(savedAddress));
    localStorage.setItem(savedAddressesKey, JSON.stringify(updatedAddresses));
    setAddress(form);
    setShowForm(false);
  };

  const continueToPayment = () => {
    if (!selectedProduct) return;

    if (!address) {
      alert("Please add a delivery address");
      setShowForm(true);
      return;
    }

    localStorage.setItem(
      discountStepKey,
      String(discountStep + 1)
    );

    localStorage.setItem(
      `orderSuccessAddress:${userKey}`,
      JSON.stringify(address)
    );
    localStorage.setItem(
      "lastOrderSuccessAddress",
      JSON.stringify(address)
    );

    setShowPaymentModal(true);
  };

  const saveSuccessfulOrder = async (response) => {
    const paymentProduct = {
      ...selectedProduct,
      originalAmount: total,
      finalAmount: orderTotal,
      discountAmount,
      discountPercent
    };

    const savedOrderResponse = await axios.post("http://localhost:8080/orders", {
      customerEmail: user.email,
      boxName: paymentProduct.name,
      amount: orderTotal,
      paymentId: response.razorpay_payment_id,
      customerName: address?.name || user?.name || "",
      phone: address?.phone || "",
      deliveryAddress: formatDeliveryAddress(address),
      address: formatDeliveryAddress(address)
    });

    localStorage.setItem(
      `orderPlan:${user.email}:${paymentProduct.name}:${orderTotal}`,
      paymentProduct.plan || "regular"
    );

    if (user?.email && discountAmount) {
      const savingsKey = `orderSavings:${user.email}`;
      const currentSavings =
        Number(localStorage.getItem(savingsKey)) || 0;

      localStorage.setItem(
        savingsKey,
        String(currentSavings + Number(discountAmount))
      );
    }

    localStorage.setItem(
      "orderSuccessProduct",
      JSON.stringify(paymentProduct)
    );
    localStorage.setItem(
      "orderSuccessOrder",
      JSON.stringify(savedOrderResponse.data || {})
    );
    localStorage.setItem(
      `orderSuccessAddress:${userKey}`,
      JSON.stringify(address)
    );
    localStorage.setItem(
      "lastOrderSuccessAddress",
      JSON.stringify(address)
    );
    localStorage.removeItem("buyNow");
    localStorage.removeItem("cart");
  };

  const handlePayment = () => {
    if (!window.Razorpay) {
      alert("Payment is loading. Please try again.");
      return;
    }

    const options = {
      key: "rzp_test_Su398yc0pdHcOv",
      amount: orderTotal * 100,
      currency: "INR",
      name: "BoxDelight",
      description: selectedProduct?.name,
      handler: async (response) => {
        try {
          await saveSuccessfulOrder(response);
          alert("Payment successful");
          setShowPaymentModal(false);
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

      <div
        style={{
          ...styles.container,
          ...(showPaymentModal ? styles.blurredCheckout : {})
        }}
      >
        <div style={styles.header}>
          <h1 style={styles.title}>Checkout</h1>
        </div>

        <div style={styles.layout}>
          {showForm ? (
            <div style={styles.panel}>
              <div style={styles.formHeader}>
                <h2 style={styles.panelTitle}>Add Delivery Address</h2>
                {address && (
                  <button
                    type="button"
                    style={styles.keepAddressBtn}
                    onClick={() => setShowForm(false)}
                  >
                    Change Address
                  </button>
                )}
              </div>

              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Contact Details</h3>
                <input
                  name="name"
                  placeholder="Name"
                  style={styles.input}
                  value={form.name}
                  onChange={handleChange}
                />
                <input
                  name="phone"
                  placeholder="Contact Number"
                  style={styles.input}
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Address</h3>
                <input
                  name="house"
                  placeholder="House no. / Building name"
                  style={styles.input}
                  value={form.house}
                  onChange={handleChange}
                />
                <input
                  name="area"
                  placeholder="Road name / Area / Colony"
                  style={styles.input}
                  value={form.area}
                  onChange={handleChange}
                />
                <input
                  name="pincode"
                  placeholder="Pincode"
                  style={styles.input}
                  value={form.pincode}
                  onChange={handleChange}
                />

                <div style={styles.row}>
                  <input
                    name="city"
                    placeholder="City"
                    style={{ ...styles.input, flex: 1 }}
                    value={form.city}
                    onChange={handleChange}
                  />
                  <select
                    name="state"
                    style={{ ...styles.input, flex: 1 }}
                    value={form.state}
                    onChange={handleChange}
                  >
                    <option value="">State</option>
                    <option>Tamil Nadu</option>
                    <option>Karnataka</option>
                    <option>Kerala</option>
                  </select>
                </div>

                <input
                  name="landmark"
                  placeholder="Nearby famous place (optional)"
                  style={styles.input}
                  value={form.landmark}
                  onChange={handleChange}
                />
              </div>

              <button style={styles.primaryBtn} onClick={saveAddress}>
                Save Address and Continue
              </button>
            </div>
          ) : (
            <div style={styles.panel}>
              <div style={styles.addressTop}>
                <h2 style={styles.panelTitle}>Delivery Address</h2>
                <button
                  style={styles.changeBtn}
                  onClick={() => {
                    setForm({
                      name: address?.name || "",
                      phone: address?.phone || "",
                      house: address?.house || "",
                      area: address?.area || address?.fullAddress || "",
                      pincode: address?.pincode || "",
                      city: address?.city || "",
                      state: address?.state || "",
                      landmark: address?.landmark || ""
                    });
                    setShowForm(true);
                  }}
                >
                  Change Address
                </button>
              </div>

              <p style={styles.boldText}>{address?.name}</p>
              {address?.fullAddress ? (
                <p style={styles.addressText}>{address.fullAddress}</p>
              ) : (
                <>
                  <p style={styles.addressText}>
                    {address?.house}, {address?.area}
                  </p>
                  <p style={styles.addressText}>
                    {address?.city} - {address?.pincode}
                  </p>
                  <p style={styles.addressText}>{address?.state}</p>
                  {address?.landmark && (
                    <p style={styles.addressText}>{address.landmark}</p>
                  )}
                </>
              )}
              <p style={styles.addressText}>{address?.phone}</p>
            </div>
          )}

          <div style={styles.summary}>
            <h2 style={styles.panelTitle}>Box Details</h2>

            <div style={styles.deliveryBox}>
              Estimated Delivery by {getEstimatedDeliveryDate()}
            </div>

            {cart.map((item, index) => (
              <div key={`${item.name}-${index}`} style={styles.productCard}>
                <img
                  src={resolveProductImage(item.image)}
                  alt={item.name}
                  style={styles.productImage}
                />

                <div>
                  <h3 style={styles.productName}>{item.name}</h3>
                  <p style={styles.price}>{"\u20B9"}{item.price}</p>
                  <p style={styles.muted}>
                    Qty: {Number(item.quantity) || 1}
                  </p>
                  {item.customizedItems?.length > 0 && (
                    <div style={styles.customized}>
                      <h4 style={styles.customTitle}>
                        Customized Products
                      </h4>
                      {item.customizedItems.map((prod, itemIndex) => (
                        <p key={itemIndex} style={styles.customItem}>
                          <b>{prod.title}</b>: {prod.selected}
                        </p>
                      ))}
                    </div>
                  )}
                  <p style={styles.muted}>
                    Subscription: {formatSubscriptionPlan(item.plan)}
                  </p>
                </div>
              </div>
            ))}

            <div style={styles.priceBox}>
              <h3 style={styles.sectionTitle}>Price Details</h3>

              <div style={styles.priceRow}>
                <span>Box Price</span>
                <span>{"\u20B9"}{total}</span>
              </div>

              <div style={styles.priceRow}>
                <span>Discount</span>
                <span style={styles.discountText}>
                  {discountPercent}% (-{"\u20B9"}{discountAmount})
                </span>
              </div>

              <hr style={styles.divider} />

              <div style={styles.priceRow}>
                <b>Order Total</b>
                <b>{"\u20B9"}{orderTotal}</b>
              </div>

              <div style={styles.discountBox}>
                Yay! You saved {"\u20B9"}{discountAmount}
              </div>

              <button style={styles.placeBtn} onClick={continueToPayment}>
                <span style={styles.placeBtnMain}>Checkout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {showPaymentModal && selectedProduct && (
        <div style={styles.paymentOverlay}>
          <section style={styles.paymentCard}>
            <button
              type="button"
              style={styles.modalClose}
              onClick={() => setShowPaymentModal(false)}
            >
              x
            </button>

            <div style={styles.paymentHeader}>
              <div>
                <h2 style={styles.paymentTitle}>Checkout</h2>
                <p style={styles.paymentSub}>
                  Secure payment for your box
                </p>
              </div>
              <div style={styles.totalPill}>
                <span style={styles.savedText}>
                  ₹{discountAmount} saved
                </span>
                <strong>₹{orderTotal}</strong>
              </div>
            </div>

            <div style={styles.shippingStrip}>
              Free Shipping on Orders Above ₹499
            </div>

            <div style={styles.paymentSection}>
              <h3 style={styles.paymentSectionTitle}>Product Details</h3>
              <div style={styles.paymentProductBox}>
                <img
                  src={resolveProductImage(selectedProduct.image)}
                  alt={selectedProduct.name}
                  style={styles.paymentImage}
                />
                <div>
                  <h3 style={styles.paymentProductName}>
                    {selectedProduct.name}
                  </h3>
                  <p style={styles.paymentPrice}>₹{orderTotal}</p>
                  <p style={styles.paymentMeta}>
                    Qty: {Number(selectedProduct.quantity) || 1}
                  </p>
                  <p style={styles.paymentMeta}>
                    Subscription: {selectedProduct.plan || "regular"}
                  </p>
                  <p style={styles.paymentSaving}>
                    Saved ₹{discountAmount} ({discountPercent}%)
                  </p>
                </div>
              </div>
            </div>

            <div style={styles.paymentReadyBox}>
              <p style={styles.readyTitle}>Ready to pay</p>
              <p style={styles.readyText}>
                Click pay to continue with Razorpay secure checkout.
              </p>
            </div>

            <button style={styles.payBtn} onClick={handlePayment}>
              Pay ₹{orderTotal}
            </button>
          </section>
        </div>
      )}
    </>
  );
};

const formatSubscriptionPlan = (plan) => {
  if (plan === "monthly") return "Monthly";
  if (plan === "quarterly") return "Quarterly";
  if (plan === "yearly") return "Yearly";
  return "Regular";
};

const styles = {
  container: {
    padding: "24px 32px 36px",
    background: "#f3f3f3",
    minHeight: "100vh"
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "16px"
  },

  title: {
    fontSize: "28px",
    margin: 0
  },

  layout: {
    display: "grid",
    gridTemplateColumns: "420px 1fr",
    gap: "24px",
    alignItems: "start"
  },

  panel: {
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.04)"
  },

  panelTitle: {
    margin: "0 0 18px",
    fontSize: "22px"
  },

  formHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },

  keepAddressBtn: {
    border: "1px solid #f59e0b",
    background: "#fff7ed",
    color: "#f59e0b",
    borderRadius: "8px",
    padding: "8px 12px",
    fontWeight: "800",
    cursor: "pointer"
  },

  section: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginTop: "18px"
  },

  sectionTitle: {
    margin: "0 0 8px",
    fontSize: "18px"
  },

  input: {
    width: "100%",
    padding: "12px 0",
    border: "none",
    borderBottom: "1px solid #d1d5db",
    outline: "none",
    background: "transparent",
    fontSize: "15px"
  },

  row: {
    display: "flex",
    gap: "15px"
  },

  primaryBtn: {
    width: "100%",
    background: "#f59e0b",
    color: "#fff",
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    fontWeight: "800",
    cursor: "pointer",
    marginTop: "22px"
  },

  addressTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  changeBtn: {
    border: "none",
    background: "transparent",
    color: "#f59e0b",
    fontWeight: "800",
    cursor: "pointer"
  },

  boldText: {
    fontWeight: "800",
    fontSize: "18px",
    margin: "0 0 10px"
  },

  addressText: {
    margin: "8px 0",
    color: "#444"
  },

  summary: {
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.04)"
  },

  deliveryBox: {
    border: "1px solid #ddd",
    padding: "13px 14px",
    borderRadius: "10px",
    marginBottom: "18px",
    background: "#fafafa",
    fontWeight: "700"
  },

  productCard: {
    display: "grid",
    gridTemplateColumns: "150px 1fr",
    gap: "18px",
    background: "#f8f8ff",
    padding: "18px",
    borderRadius: "14px",
    marginBottom: "18px",
    alignItems: "start"
  },

  productImage: {
    width: "150px",
    height: "150px",
    objectFit: "contain",
    borderRadius: "10px",
    background: "#fff"
  },

  productName: {
    margin: "0 0 8px",
    fontSize: "20px"
  },

  price: {
    color: "#f59e0b",
    fontWeight: "800",
    margin: "0 0 8px"
  },

  muted: {
    color: "#666",
    margin: "6px 0"
  },

  customized: {
    marginTop: "10px"
  },

  customTitle: {
    margin: "0 0 8px"
  },

  customItem: {
    margin: "5px 0"
  },

  priceBox: {
    marginTop: "18px",
    borderTop: "1px solid #ddd",
    paddingTop: "18px"
  },

  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px"
  },

  discountText: {
    color: "#16a34a",
    fontWeight: "800"
  },

  divider: {
    border: "none",
    borderTop: "1px solid #ddd",
    margin: "12px 0"
  },

  discountBox: {
    background: "#dcfce7",
    color: "#15803d",
    padding: "12px",
    borderRadius: "10px",
    marginTop: "15px",
    marginBottom: "15px",
    fontWeight: "800"
  },

  placeBtn: {
    width: "360px",
    maxWidth: "100%",
    minHeight: "58px",
    background: "#f59e0b",
    color: "#fff",
    padding: "8px 18px",
    border: "none",
    borderRadius: "12px",
    fontWeight: "800",
    fontSize: "16px",
    cursor: "pointer",
    margin: "16px auto 0",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2px",
    boxShadow: "0 10px 22px rgba(245,158,11,0.28)"
  },

  placeBtnMain: {
    fontSize: "19px",
    lineHeight: 1
  },

  placeBtnSub: {
    color: "#fff7ed",
    fontSize: "12px",
    fontWeight: "700",
    lineHeight: 1.2
  },

  blurredCheckout: {
    filter: "blur(5px)",
    pointerEvents: "none",
    userSelect: "none"
  },

  paymentOverlay: {
    position: "fixed",
    inset: 0,
    zIndex: 3000,
    background: "rgba(17, 24, 39, 0.32)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "86px 18px 36px",
    overflowY: "auto"
  },

  paymentCard: {
    width: "460px",
    maxWidth: "100%",
    position: "relative",
    background: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 24px 70px rgba(0,0,0,0.28)",
    border: "1px solid #ececec"
  },

  modalClose: {
    position: "absolute",
    top: "12px",
    right: "12px",
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    border: "none",
    background: "#fff7ed",
    color: "#b45309",
    fontWeight: "900",
    cursor: "pointer",
    zIndex: 2
  },

  paymentHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    padding: "22px 24px 18px"
  },

  paymentTitle: {
    margin: 0,
    fontSize: "28px"
  },

  paymentSub: {
    margin: "5px 0 0",
    color: "#555",
    fontSize: "14px",
    fontWeight: "700"
  },

  totalPill: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "3px",
    paddingRight: "28px",
    whiteSpace: "nowrap"
  },

  savedText: {
    background: "#dcfce7",
    color: "#15803d",
    borderRadius: "999px",
    padding: "5px 11px",
    fontSize: "12px",
    fontWeight: "800"
  },

  shippingStrip: {
    background: "#fff7ed",
    color: "#b45309",
    textAlign: "center",
    padding: "12px 14px",
    fontWeight: "800",
    borderTop: "1px solid #fed7aa",
    borderBottom: "1px solid #fed7aa"
  },

  paymentSection: {
    margin: "16px",
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #eee"
  },

  paymentSectionTitle: {
    margin: "0 0 14px",
    fontSize: "20px"
  },

  paymentProductBox: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
    background: "#fff8ed",
    borderRadius: "12px",
    padding: "16px"
  },

  paymentImage: {
    width: "96px",
    height: "96px",
    objectFit: "contain",
    borderRadius: "10px",
    background: "#fff"
  },

  paymentProductName: {
    margin: "0 0 8px",
    fontSize: "18px"
  },

  paymentPrice: {
    margin: "0 0 8px",
    color: "#f59e0b",
    fontWeight: "900",
    fontSize: "21px"
  },

  paymentMeta: {
    margin: "5px 0",
    color: "#333",
    fontSize: "14px"
  },

  paymentSaving: {
    margin: "8px 0 0",
    color: "#16a34a",
    fontWeight: "800",
    fontSize: "14px"
  },

  paymentReadyBox: {
    margin: "0 16px 16px",
    padding: "15px 16px",
    border: "1px solid #eee",
    borderRadius: "12px",
    background: "#fff"
  },

  readyTitle: {
    margin: "0 0 6px",
    fontWeight: "900",
    fontSize: "17px"
  },

  readyText: {
    margin: 0,
    color: "#555",
    fontSize: "14px"
  },

  payBtn: {
    width: "calc(100% - 32px)",
    margin: "0 16px 18px",
    padding: "15px",
    border: "none",
    borderRadius: "10px",
    background: "#f59e0b",
    color: "#fff",
    fontWeight: "900",
    fontSize: "20px",
    cursor: "pointer",
    boxShadow: "0 8px 22px rgba(245,158,11,0.28)"
  }
};

export default Checkout;
