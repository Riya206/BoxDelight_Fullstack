import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import jsPDF from "jspdf";
import ShopNavbar from "../components/ShopNavbar";

import box1 from "../assets/box1.png";
import box2 from "../assets/box2.png";
import box4 from "../assets/box4.png";
import box5 from "../assets/box5.png";
import box6 from "../assets/box6.png";
import box7 from "../assets/box7.png";
import box8 from "../assets/box8.png";
import box9 from "../assets/box9.png";
import box11 from "../assets/box11.png";
import box12 from "../assets/box12.png";
import box13 from "../assets/box13.png";
import box14 from "../assets/box14.png";
const assetImages = import.meta.glob("../assets/*", {
  eager: true,
  query: "?url",
  import: "default"
});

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
      (address.fullAddress ||
        address.address ||
        (address.house &&
          address.area &&
          address.city &&
          address.state &&
          address.pincode))
  );

const formatAddress = (address) =>
  address.fullAddress
    ? [`${address.name}`, address.fullAddress, `Phone: ${address.phone}`]
        .filter(Boolean)
        .join(", ")
    : [
        `${address.name}`,
        address.house,
        address.area,
        address.city,
        `${address.state} - ${address.pincode}`,
        address.phone ? `Phone: ${address.phone}` : ""
      ]
        .filter(Boolean)
        .join(", ");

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

const safeJsonParse = (value, fallback = null) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const getLatestSavedAddress = (userKey) => {
  try {
    const savedAddresses = JSON.parse(
      localStorage.getItem(`addresses:${userKey}`) || "[]"
    );

    if (!Array.isArray(savedAddresses) || savedAddresses.length === 0) {
      return null;
    }

    return normalizeStoredAddress(savedAddresses[savedAddresses.length - 1]);
  } catch {
    return null;
  }
};

const getAnySavedAddress = () => {
  const directAddress = normalizeStoredAddress(
    safeJsonParse(localStorage.getItem("lastOrderSuccessAddress"))
  );

  if (hasValidAddress(directAddress)) return directAddress;

  const keys = Object.keys(localStorage);

  for (const key of keys.filter((item) => item.startsWith("orderSuccessAddress:"))) {
    const stored = normalizeStoredAddress(safeJsonParse(localStorage.getItem(key)));
    if (hasValidAddress(stored)) return stored;
  }

  for (const key of keys.filter((item) => item.startsWith("checkoutAddress:"))) {
    const stored = normalizeStoredAddress(safeJsonParse(localStorage.getItem(key)));
    if (hasValidAddress(stored)) return stored;
  }

  for (const key of keys.filter((item) => item.startsWith("addresses:"))) {
    const addresses = safeJsonParse(localStorage.getItem(key), []);
    if (!Array.isArray(addresses)) continue;

    const stored = [...addresses]
      .reverse()
      .map(normalizeStoredAddress)
      .find(hasValidAddress);

    if (stored) return stored;
  }

  return null;
};

const OrderSuccess = () => {
  const navigate = useNavigate();
const order =
  safeJsonParse(
    localStorage.getItem("orderSuccessProduct"),
    {}
  ) || {};
  const savedOrder = safeJsonParse(
    localStorage.getItem("orderSuccessOrder"),
    {}
  ) || {};
  const user = safeJsonParse(localStorage.getItem("user"), {}) || {};
  const rawUserKey = user?.email || "guest";
  const userKeys = [
    rawUserKey,
    String(rawUserKey).trim().toLowerCase(),
    "guest"
  ].filter((value, index, list) => value && list.indexOf(value) === index);
  const userKey = userKeys[0] || "guest";
  localStorage.removeItem("address");
  const successAddress = userKeys
    .map((key) =>
      normalizeStoredAddress(
        safeJsonParse(localStorage.getItem(`orderSuccessAddress:${key}`))
      )
    )
    .find(hasValidAddress);
  const checkoutAddress = userKeys
    .map((key) =>
      normalizeStoredAddress(
        safeJsonParse(localStorage.getItem(`checkoutAddress:${key}`))
      )
    )
    .find(hasValidAddress);
  const savedAddress = userKeys
    .map((key) => getLatestSavedAddress(key))
    .find(hasValidAddress);
  const orderAddress = normalizeStoredAddress({
    name: savedOrder.customerName || user?.name || "",
    phone: savedOrder.phone || "",
    fullAddress: savedOrder.deliveryAddress || savedOrder.address || ""
  });
  const storedAddress =
    successAddress ||
    checkoutAddress ||
    orderAddress ||
    savedAddress ||
    getAnySavedAddress() ||
    {};
  const address = hasValidAddress(storedAddress) ? storedAddress : null;

  if (storedAddress && isSampleAddress(storedAddress)) {
    userKeys.forEach((key) => {
      localStorage.removeItem(`orderSuccessAddress:${key}`);
      localStorage.removeItem(`checkoutAddress:${key}`);
    });
  }

 

  // DELIVERY DATE +5 DAYS
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 5);

  const deliveryDate = futureDate.toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long"
    }
  );

  const downloadPdf = () => {
    const doc = new jsPDF();
    const shippingAddress = address
      ? formatAddress(address)
      : "No shipping address selected";

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("BoxDelight Order PDF", 20, 22);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text("Order confirmation details", 20, 31);
    doc.text(`Delivery Date: ${deliveryDate}`, 20, 43);
    doc.text("Shipping Address:", 20, 55);
    doc.text(doc.splitTextToSize(shippingAddress, 170), 20, 62);

    const tableTop = 86;
    doc.setFont("helvetica", "bold");
    doc.text("Product", 20, tableTop);
    doc.text("Qty", 95, tableTop);
    doc.text("Subscription", 120, tableTop);
    doc.text("Amount", 170, tableTop);

    doc.setLineWidth(0.2);
    doc.line(20, tableTop + 4, 190, tableTop + 4);

    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(order?.name || "-", 62), 20, tableTop + 14);
    doc.text(String(order?.quantity || 1), 95, tableTop + 14);
    doc.text(order?.subscription || order?.plan || "Monthly", 120, tableTop + 14);
    doc.text(`Rs. ${order?.price || 0}`, 170, tableTop + 14);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`Total: Rs. ${order?.price || 0}`, 20, tableTop + 34);

    doc.save(`boxdelight-order-${Date.now()}.pdf`);
  };

  return (
    <>
    <ShopNavbar />
    <div style={styles.container}>

      <div style={styles.card}>

        <div style={styles.cardTop}>
        {/* SUCCESS */}
<div style={styles.successRow}>

  <FaCheckCircle
    size={35}
    color="#f59e0b"
  />

  <h1 style={styles.successTitle}>
    Order placed, thank you!
  </h1>

</div>

          <button
            type="button"
            style={styles.downloadBtn}
            onClick={downloadPdf}
          >
            Download PDF
          </button>
        </div>

<p style={styles.confirmText}>
  Confirmation will be sent soon.
</p>

        {/* ADDRESS */}
        <div style={styles.section}>
          {address ? (
            <p>
              <b>Shipping to {address.name || user?.name || "Customer"}</b>,{" "}
              {address.fullAddress ||
                `${address.house}, ${address.area}, ${address.city}, ${address.state} - ${address.pincode}`}
            </p>
          ) : (
            <p style={styles.missingAddress}>
              No shipping address selected.
            </p>
          )}
        </div>

        <hr />

        {/* DELIVERY */}
      <div style={styles.deliveryBox}>

  <div>
    <h2>{deliveryDate}</h2>

    <p>Delivery date</p>

    <div style={styles.productInfo}>

      <img
        src={resolveOrderImage(order?.image)}
        alt={order?.name}
        style={styles.image}
      />

      <div>

        <h3>{order?.name}</h3>

        <p style={styles.price}>
          ₹{order?.price}
        </p>

        <p>
          Quantity:
          {" "}
          {order?.quantity || 1}
        </p>

        <p>
          Subscription:
          {" "}
          {order?.subscription || "Monthly"}
        </p>

        <p style={styles.smallText}>
          Ships from BoxDelight
        </p>

        <p style={styles.smallText}>
          Sold by Wellness Retail
        </p>

      </div>

    </div>

  </div>

</div>

        {/* BUTTONS */}
        <div style={styles.btnRow}>

          <button
            style={styles.btn}
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>

          <button
            style={styles.orderBtn}
            onClick={() => navigate("/orders")}
          >
            Review your recent orders
          </button>

        </div>

      </div>
<div style={styles.recommendSection}>
  <h2 style={styles.recommendTitle}>Inspired by your cart</h2>

  <div style={styles.productsGrid}>

    <div style={styles.productCard}>
      <img src={box1} alt="" style={styles.productImage} />
      <h3>Glow Essential Box</h3>
      <p style={styles.productPrice}>₹499</p>
      <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
    </div>

    <div style={styles.productCard}>
      <img src={box2} alt="" style={styles.productImage} />
      <h3>Brightening & Glow Box</h3>
      <p style={styles.productPrice}>₹599</p>
      <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
    </div>

    <div style={styles.productCard}>
      <img src={box4} alt="" style={styles.productImage} />
      <h3>Scalp Detox Box</h3>
      <p style={styles.productPrice}>₹549</p>
      <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
    </div>
<div style={styles.productCard}>
  <img src={box5} alt="" style={styles.productImage} />
  <h3>Anti Aging Repair Box</h3>
  <p style={styles.productPrice}>₹597</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.productCard}>
  <img src={box6} alt="" style={styles.productImage} />
  <h3>Acne Control Box</h3>
  <p style={styles.productPrice}>₹399</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.productCard}>
  <img src={box7} alt="" style={styles.productImage} />
  <h3>Wellness Treat Box</h3>
  <p style={styles.productPrice}>₹399</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>
<div style={styles.productCard}>
  <img src={box8} alt="" style={styles.productImage} />
  <h3>Spa Retreat Box</h3>
  <p style={styles.productPrice}>₹699</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.productCard}>
  <img src={box9} alt="" style={styles.productImage} />
  <h3>Makeover Box</h3>
  <p style={styles.productPrice}>₹749</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.productCard}>
  <img src={box11} alt="" style={styles.productImage} />
  <h3>Haircare Control Box</h3>
  <p style={styles.productPrice}>₹649</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.productCard}>
  <img src={box12} alt="" style={styles.productImage} />
  <h3>Frizz Control Box</h3>
  <p style={styles.productPrice}>₹899</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.productCard}>
  <img src={box13} alt="" style={styles.productImage} />
  <h3>Hair Growth Boost Box</h3>
  <p style={styles.productPrice}>₹499</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.productCard}>
  <img src={box14} alt="" style={styles.productImage} />
  <h3>Luxury Hair Spa Box</h3>
  <p style={styles.productPrice}>₹799</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>
  </div>
</div>
    </div>
      </>
  );
};

const resolveOrderImage = (image) => {
  if (!image) {
    return box1;
  }

  if (
    image.startsWith("http") ||
    image.startsWith("data:") ||
    image.startsWith("blob:") ||
    image.startsWith("/assets/")
  ) {
    return image;
  }

  const fileName = image.split(/[\\/]/).pop();
  const match = Object.entries(assetImages).find(([path]) =>
    path.toLowerCase().endsWith(`/${fileName}`.toLowerCase())
  );

  return match?.[1] || box1;
};

const styles = {
  title: {
  fontSize: "36px",
  marginBottom: "14px",
  color: "#111"
},
container: {
  background: "#f3f3f3",
  minHeight: "100vh",
  padding: "30px"
},

  card: {
    background: "#fff",
    borderRadius: "10px",
    padding: "30px",
    maxWidth: "1000px",
    margin: "auto"
  },
cardTop: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "18px"
},
downloadBtn: {
  background: "#f59e0b",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  padding: "12px 18px",
  fontWeight: "700",
  cursor: "pointer",
  whiteSpace: "nowrap"
},
recommendSection: {
  marginTop: "50px"
},

recommendTitle: {
  fontSize: "38px",
  fontWeight: "bold",
  marginBottom: "30px"
},

productsGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "30px"
},
successTitle: {
  color: "#111",
  fontSize: "42px",
  fontWeight: "700",
  margin: 0
},

confirmText: {
  marginTop: "10px",
  color: "#555",
  fontSize: "17px"
},
productCard: {
  background: "#fff",
  borderRadius: "20px",
  overflow: "hidden",
  paddingBottom: "20px",
  textAlign: "center"
},

productImage: {
  width: "100%",
  height: "300px",
  objectFit: "cover",
  borderRadius: "16px"
},

productPrice: {
  fontSize: "28px",
  fontWeight: "bold"
},

buyBtn: {
  background: "#f59e0b",
  color: "#fff",
  border: "none",
  padding: "12px 25px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "500",
  fontSize: "14px",
  fontFamily: "Segoe UI, sans-serif",
  letterSpacing: "0"
},
  successRow: {
    display: "flex",
    alignItems: "center",
    gap: "15px"
  },

  section: {
    marginTop: "20px",
    marginBottom: "20px",
    fontSize: "18px",
    lineHeight: "30px"
  },
  missingAddress: {
    color: "#666",
    fontWeight: "700",
    margin: 0
  },

  deliveryBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "30px"
  },

  image: {
    width: "120px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "10px"
  },

  rewardBox: {
    marginTop: "30px",
    background: "#fff7ed",
    border: "1px solid #fed7aa",
    borderRadius: "16px",
    padding: "22px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px"
  },

  rewardLabel: {
    margin: "0 0 8px",
    color: "#b45309",
    fontWeight: "800"
  },

  rewardTitle: {
    margin: "0 0 8px",
    fontSize: "26px"
  },

  rewardText: {
    margin: 0,
    color: "#555",
    fontSize: "16px"
  },

  rewardBtn: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "12px 20px",
    fontWeight: "800",
    cursor: "pointer",
    whiteSpace: "nowrap"
  },

  btnRow: {
    display: "flex",
    gap: "20px",
    marginTop: "40px"
  },
productInfo: {
  display: "flex",
  gap: "20px",
  alignItems: "center",
  marginTop: "25px"
},

price: {
  color: "#b12704",
  fontWeight: "bold",
  marginTop: "10px"
},

smallText: {
  color: "#555",
  marginTop: "5px"
},
  btn: {
    flex: 1,
    padding: "15px",
    border: "none",
   background: "#f59e0b",
color: "#fff",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  orderBtn: {
    flex: 1,
    padding: "15px",
    border: "none",
   background: "#f59e0b",
color: "#fff",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer"
  },
  
};

export default OrderSuccess;
