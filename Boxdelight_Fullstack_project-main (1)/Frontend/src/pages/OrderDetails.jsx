import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheck,
  FaChevronRight,
  FaExternalLinkAlt,
  FaRegStar,
  FaStar,
  FaUpload
} from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";
import { resolveProductImage } from "../utils/productImage";
import box1 from "../assets/box1.png";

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
      address?.fullAddress,
      address?.address,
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
      (
        address.address ||
        (
          address.house &&
          address.area &&
          address.city &&
          address.state &&
          address.pincode
        )
      )
  );

const getSavedAddress = (email) => {
  localStorage.removeItem("address");

  const userKey = email || "guest";
  const orderAddress =
    JSON.parse(localStorage.getItem(`orderSuccessAddress:${userKey}`)) || {};

  if (hasValidAddress(orderAddress)) return orderAddress;

  const checkoutAddress =
    JSON.parse(localStorage.getItem(`checkoutAddress:${userKey}`)) || {};

  if (hasValidAddress(checkoutAddress)) return checkoutAddress;

  try {
    const savedAddresses = JSON.parse(
      localStorage.getItem(`addresses:${email || "guest"}`) || "[]"
    );

    if (Array.isArray(savedAddresses) && savedAddresses.length) {
      const latestAddress = savedAddresses[savedAddresses.length - 1];

      if (hasValidAddress(latestAddress)) {
        return latestAddress;
      }
    }
  } catch {
    return {};
  }

  return {};
};

const OrderDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order || {};
  const product = location.state?.product || buildFallbackProduct(order);
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const savedAddress = getSavedAddress(user.email);
  const address =
    order.deliveryAddress || order.address
      ? {
          name: order.customerName || savedAddress.name || user.name || "",
          phone: order.phone || savedAddress.phone || "",
          address: order.deliveryAddress || order.address
        }
      : savedAddress;

  const review = getSavedReview(product.name, user.email);
  const statusStep = getCurrentStep(order.paymentStatus);
  const amount = Number(order.amount || product.price || 0);
  const discount = Number(product.discountAmount || 0);
  const plan = getOrderPlan(order, product, user.email, amount);
  const isRegular = plan === "regular";

  const openProductDetails = (focusReview = false) => {
    navigate(`/product/${product.id || "details"}`, {
      state: {
        product,
        focusReview
      }
    });
  };

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <div style={styles.accountLayout}>
        <AccountDashboard />

        <main style={styles.container}>
          <button style={styles.backBtn} onClick={() => navigate("/orders")}>
            <FaArrowLeft />
            Order Details
          </button>

          <section style={styles.topCard}>
            <div>
              <p style={styles.muted}>Sub Order ID</p>
              <h2 style={styles.orderId}>#{getOrderId(order)}</h2>
            </div>

            <div style={styles.paymentBox}>
              <span>Payment Mode</span>
              <b>Online Payment</b>
            </div>
          </section>

          <section style={styles.actionStrip}>
            <button
              style={styles.outlineBtn}
              onClick={() =>
                navigate("/map-tracking", {
                  state: { order, product }
                })
              }
            >
              <FaExternalLinkAlt />
              Open Tracking
            </button>
          </section>

          <section style={styles.card}>
            <h1 style={styles.sectionTitle}>Product Details</h1>

            <button style={styles.productRow} onClick={() => openProductDetails()}>
              <img
                src={getProductImage(product)}
                alt={product.name}
                style={styles.productImage}
              />

              <div style={styles.productInfo}>
                <span style={styles.badge}>BoxDelight</span>
                <h2 style={styles.productName}>{product.name}</h2>
                <p style={styles.productMeta}>{"\u20B9"}{amount}</p>
                <p style={styles.productMeta}>
                  Quantity: {order.quantity || product.quantity || 1}
                </p>
              </div>

              <FaChevronRight style={styles.chevron} />
            </button>
          </section>

          <section style={styles.card}>
            <div style={styles.reviewPrompt}>
              <div>
                <h1 style={styles.sectionTitle}>Customer Review</h1>
                <div style={styles.stars}>
                  {[1, 2, 3, 4, 5].map((star) =>
                    star <= Number(review?.rating || 0) ? (
                      <FaStar key={star} />
                    ) : (
                      <FaRegStar key={star} />
                    )
                  )}
                </div>
                <p style={styles.reviewText}>
                  {review?.comment ||
                    "Rate this box, write your experience, and upload an image."}
                </p>
              </div>

              <button style={styles.reviewBtn} onClick={() => openProductDetails(true)}>
                <FaUpload />
                {review ? "Edit Review" : "Write Review"}
              </button>
            </div>
          </section>

          <section style={styles.card}>
            <h1 style={styles.sectionTitle}>Order Tracking</h1>

            <div style={styles.tracking}>
              {["Order Placed", "Confirmed", "Shipped", "Out For Delivery", "Delivered"].map(
                (label, index) => (
                  <React.Fragment key={label}>
                    <div style={styles.trackRow}>
                      <span
                        style={
                          index <= statusStep
                            ? styles.trackDone
                            : styles.trackPending
                        }
                      >
                        {index <= statusStep && <FaCheck />}
                      </span>
                      <div>
                        <h3
                          style={
                            index <= statusStep
                              ? styles.trackActiveText
                              : styles.trackPendingText
                          }
                        >
                          {label}
                        </h3>
                        {index <= statusStep && (
                          <p style={styles.trackDate}>{getDisplayDate(order)}</p>
                        )}
                      </div>
                    </div>
                    {index < 4 && <div style={styles.trackLine} />}
                  </React.Fragment>
                )
              )}
            </div>
          </section>

          {isRegular && (
            <button
              type="button"
              style={styles.cancelOrderRow}
              onClick={() =>
                navigate("/cancel-order", {
                  state: { order, product }
                })
              }
            >
              <span>Cancel Order</span>
              <FaChevronRight />
            </button>
          )}

          <section style={styles.card}>
            <h1 style={styles.sectionTitle}>Order Details</h1>

            <div style={styles.priceLine}>
              <span>Total Price</span>
              <b>+ {"\u20B9"}{amount + discount}</b>
            </div>

            <div style={styles.priceLine}>
              <span>Total Discounts</span>
              <b style={styles.green}>- {"\u20B9"}{discount}</b>
            </div>

            <div style={styles.totalLine}>
              <span>Order Total</span>
              <b>{"\u20B9"}{amount}</b>
            </div>

            {discount > 0 && (
              <div style={styles.discountBox}>
                Yay! Your total discount is {"\u20B9"}{discount}
              </div>
            )}
          </section>

          <section style={styles.card}>
            <h1 style={styles.sectionTitle}>Delivery Address</h1>
            <p style={styles.addressName}>{address.name || "Address not added"}</p>
            {address.name && (
              <p style={styles.addressText}>
                {address.address ||
                  [
                    address.house,
                    address.area,
                    address.city,
                    address.state
                  ]
                    .filter(Boolean)
                    .join(", ")}
                {!address.address && address.pincode ? ` - ${address.pincode}` : ""}
              </p>
            )}
            {address.phone && <p style={styles.addressText}>{address.phone}</p>}
          </section>
        </main>
      </div>

      <UserFooter />
    </div>
  );
};

const getOrderPlan = (order, product, email, amount) => {
  const savedPlan = localStorage.getItem(
    `orderPlan:${email}:${order.boxName || product.name}:${amount}`
  );
  const plan = String(
    savedPlan || order.plan || order.subscription || product.plan || "regular"
  ).toLowerCase();

  return plan === "regular buy" ? "regular" : plan;
};

const getSavedReview = (productName, email) => {
  if (!productName || !email) return null;

  return JSON.parse(localStorage.getItem(`orderReview:${email}:${productName}`));
};

const getCurrentStep = (status) => {
  const value = String(status || "").toUpperCase();

  if (value === "DELIVERED" || value === "COMPLETED") return 4;
  if (value === "OUT FOR DELIVERY" || value === "OUT_FOR_DELIVERY") return 3;
  if (value === "SHIPPED") return 2;
  if (value === "CONFIRMED" || value === "PROCESSING") return 1;
  return 0;
};

const getOrderId = (order) => {
  const id = order?.id ? String(order.id) : "BDORDER";
  return id.length > 16 ? id.slice(-16) : id;
};

const getDisplayDate = (order) => {
  const source = order?.createdAt || order?.orderDate || order?.date;
  const date = source ? new Date(source) : new Date();

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
};

const buildFallbackProduct = (order) => ({
  id: order?.id || "details",
  name: order?.boxName || "BoxDelight Box",
  price: order?.amount || 0,
  image: "box1.png",
  plan: "regular",
  description: "A curated BoxDelight box prepared for your routine.",
  items: [],
  options: []
});

const getProductImage = (product) => {
  return resolveProductImage(product?.image, box1);
};

const styles = {
  page: 
  { minHeight: "100vh",
    background: "#f5f5f5"
  },
  accountLayout:
  { display: "flex", 
    gap: "30px",
    padding: "40px", 
    alignItems: "flex-start" 
  },
  container: { flex: 1, minWidth: 0 },
  backBtn: { border: "none", background: "transparent", display: "inline-flex", alignItems: "center", gap: "14px", fontSize: "28px", fontWeight: "800", cursor: "pointer", marginBottom: "24px" },
  topCard: { background: "#fff", borderRadius: "20px", padding: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" },
  muted: { color: "#777", margin: "0 0 8px" },
  orderId: { margin: 0, fontSize: "24px" },
  paymentBox: { display: "grid", gap: "6px", color: "#555", textAlign: "right" },
  actionStrip: { background: "#fff", borderRadius: "18px", padding: "16px", display: "flex", marginBottom: "18px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" },
  outlineBtn: { border: "1px solid #f59e0b", background: "#fff7ed", color: "#b45309", borderRadius: "12px", padding: "13px 18px", fontWeight: "800", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "10px" },
  card: { background: "#fff", borderRadius: "20px", padding: "26px", marginBottom: "18px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" },
  sectionTitle: { fontSize: "30px", margin: "0 0 22px" },
  productRow: { width: "100%", border: "none", background: "transparent", padding: 0, display: "grid", gridTemplateColumns: "110px 1fr auto", gap: "22px", alignItems: "center", cursor: "pointer", textAlign: "left" },
  productImage: { width: "105px", height: "105px", objectFit: "contain", border: "1px solid #eee", borderRadius: "14px" },
  productInfo: { minWidth: 0 },
  badge: { display: "inline-block", background: "#fff7ed", color: "#b45309", padding: "6px 12px", borderRadius: "999px", fontWeight: "800", marginBottom: "10px" },
  productName: { margin: "0 0 8px", fontSize: "24px" },
  productMeta: { margin: "6px 0", color: "#555" },
  chevron: { color: "#777", fontSize: "20px" },
  reviewPrompt: { display: "flex", justifyContent: "space-between", gap: "20px", alignItems: "center" },
  stars: { display: "flex", gap: "9px", color: "#f59e0b", fontSize: "24px", marginBottom: "10px" },
  reviewText: { margin: 0, color: "#555" },
  reviewBtn: { border: "none", background: "#f59e0b", color: "#fff", padding: "13px 18px", borderRadius: "12px", fontWeight: "800", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "10px" },
  tracking: { padding: "4px 0" },
  trackRow: { display: "flex", gap: "18px", alignItems: "center" },
  trackDone: { width: "26px", height: "26px", borderRadius: "50%", background: "#f59e0b", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px" },
  trackPending: { width: "26px", height: "26px", borderRadius: "50%", background: "#fff", border: "3px solid #d1d5db" },
  trackLine: { width: "3px", height: "52px", background: "#e5e7eb", marginLeft: "11px" },
  trackActiveText: { margin: 0, color: "#f59e0b", fontSize: "22px" },
  trackPendingText: { margin: 0, color: "#777", fontSize: "22px" },
  trackDate: { margin: "6px 0 0", color: "#777" },
  cancelOrderRow: { width: "100%", border: "none", background: "#fff", borderRadius: "20px", padding: "24px 26px", marginBottom: "18px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontFamily: "inherit", fontSize: "24px", fontWeight: "800", color: "#333" },
  priceLine: { display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #eee", color: "#555", fontSize: "18px" },
  totalLine: { display: "flex", justifyContent: "space-between", padding: "18px 0", fontSize: "22px", fontWeight: "800" },
  green: { color: "#059669" },
  discountBox: { background: "#ecfdf5", color: "#047857", padding: "16px", borderRadius: "12px", fontWeight: "800", textAlign: "center" },
  addressName: { fontSize: "20px", fontWeight: "800", margin: "0 0 8px" },
  addressText: { color: "#555", fontSize: "17px", lineHeight: 1.6, margin: "0 0 4px" }
};

export default OrderDetails;
