import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import {
  FaArrowLeft,
  FaTrash,
  FaPlus
} from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import { resolveProductImage } from "../utils/productImage";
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

const getDeliveryText = (plan) => {

  switch (plan) {

    case "monthly":
      return "Delivered every month";

    case "quarterly":
      return "Delivered every 3 months";

    case "yearly":
      return "Delivered every year";

    default:
      return "One-time purchase";
  }
};

const getNextDeliveryDate = (plan) => {

  const today = new Date();

  switch (plan) {

    case "monthly":
      today.setMonth(
        today.getMonth() + 1
      );
      break;

    case "quarterly":
      today.setMonth(
        today.getMonth() + 3
      );
      break;

    case "yearly":
      today.setFullYear(
        today.getFullYear() + 1
      );
      break;

    default:
      return "No recurring delivery";
  }

  return today.toDateString();
};
const PlaceOrder = () => {
  const navigate = useNavigate();
const location = useLocation();

const product = location.state?.product;
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userKey = user?.email || "guest";
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState(null);
  const [showGift, setShowGift] = useState(false);

  useEffect(() => {
    const buyNowData = JSON.parse(localStorage.getItem("buyNow"));
    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
    localStorage.removeItem("address");
    const savedAddress = JSON.parse(
      localStorage.getItem(`checkoutAddress:${userKey}`) || "null"
    );
    

    if (buyNowData) {
      setCart([buyNowData]);
    } else {
      setCart(cartData);
    }

    setAddress(savedAddress);
  }, [userKey]);

  // DELIVERY DATE (+5 DAYS)
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 5);

  const deliveryDate = futureDate.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  // INCREMENT
  const increaseQty = (index) => {
    const updated = [...cart];

    updated[index].quantity =
      (updated[index].quantity || 1) + 1;

    setCart(updated);
  };

  // DECREMENT
  const decreaseQty = (index) => {
    const updated = [...cart];

    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      setCart(updated);
    }
  };

  // TOTAL
  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * (item.quantity || 1),
    0
  );

  const delivery = 40;
  const cod = 14;

  const orderTotal = total + cod;

  // PLACE ORDER
  const placeOrder = () => {
  const getNextDeliveryDate = (plan) => {
  const date = new Date();

  if (plan === "Monthly") {
    date.setMonth(date.getMonth() + 1);
  } else if (plan === "Quarterly") {
    date.setMonth(date.getMonth() + 3);
  } else if (plan === "Yearly") {
    date.setFullYear(date.getFullYear() + 1);
  } else {
    date.setDate(date.getDate() + 5);
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
};

const getDeliveryText = (plan) => {
  if (plan === "Monthly") {
    return "Your box will be delivered every month.";
  }

  if (plan === "Quarterly") {
    return "Your box will be delivered every 3 months.";
  }

  if (plan === "Yearly") {
    return "Your box will be delivered once every year.";
  }

  return "One-time purchase with standard delivery.";
};
  };

  return (
    <>
    <ShopNavbar />
    <div style={styles.container}>

      

      {/* ADDRESS */}
      <div style={styles.card}>
        <h2>Delivering to {address?.name}</h2>

        <p>
          {address?.house}, {address?.area}
        </p>

        <p>
          {address?.city}, {address?.state} -{" "}
          {address?.pincode}
        </p>

        <p>{address?.phone}</p>
{localStorage.getItem("deliveryInstruction") && (
  <p style={styles.instruction}>
    Instruction:
    {" "}
    {localStorage.getItem("deliveryInstruction")}
  </p>
)}
       <p
  style={styles.link}
  onClick={() => navigate("/checkout")}
>
  Change delivery address
</p>

<p
  style={styles.link}
  onClick={() => {
    const instruction = prompt(
      "Enter delivery instructions"
    );

    if (instruction) {
      localStorage.setItem(
        "deliveryInstruction",
        instruction
      );

      alert("Instruction Added ✅");
    }
  }}
>
  Add delivery instructions
</p>
      </div>

      {/* DELIVERY DATE */}
      <div style={styles.card}>
        <h1 style={{ marginBottom: "10px" }}>
          Arriving {deliveryDate}
        </h1>

        <p>
          FREE Delivery Available
        </p>

        <div style={styles.delivery}>
          <div style={styles.circle}></div>

          <div>
            <h3>{deliveryDate}</h3>
            <p>FREE Delivery</p>
          </div>
        </div>
      </div>

{/* PRODUCTS */}

{cart?.map((item, i) => (

  <div key={i} style={styles.productCard}>

   <img
  src={resolveProductImage(item.image)}
  alt={item.name}
  style={styles.productImg}
/>
    <div>

      <h2>{item?.name}</h2>

      <p style={styles.offer}>
        22% off
      </p>

      <h1>
        ₹{item?.price * (item?.quantity || 1)}
      </h1>

      <p>Ships from BoxDelight</p>

      <p>Sold by Wellness Retail</p>

      <p>
        Subscription:
        {" "}
        <span style={styles.plan}>
          {item?.plan || "Regular Buy"}
        </span>
      </p>

      <p style={styles.subscriptionText}>
        {getDeliveryText(item?.plan)}
      </p>

      <p style={styles.deliveryText}>
        Next Delivery:
        {" "}
        {getNextDeliveryDate(item?.plan)}
      </p>

      {/* QUANTITY */}

      <div style={styles.qtyBox}>

        <button
          style={styles.qtyBtn}
          onClick={() => decreaseQty(i)}
        >
          <FaTrash />
        </button>

        <span>
          {item?.quantity || 1}
        </span>

        <button
          style={styles.qtyBtn}
          onClick={() => increaseQty(i)}
        >
          <FaPlus />
        </button>

      </div>
     <div
  onClick={() => setShowGift(!showGift)}
  style={{
    cursor: "pointer",
    color: "#2563eb",
    fontWeight: "600"
  }}
>
  🎁 Add Gift Options
</div>
{showGift && (
  <div
    style={{
      marginTop: "10px",
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      maxWidth: "400px"
    }}
  >
    <input
      type="text"
      placeholder="Enter gift message"
      style={{
        width: "350px",
        padding: "8px",
        marginBottom: "10px"
      }}
    />

    <label>
      <input type="checkbox" />
      Gift Wrap This Order
    </label>
  </div>
)}

    </div>

  </div>

))}

      {/* TERMS */}
      <div style={styles.card}>
        <p>
          By placing your order, you agree to Amazon's privacy. notice and conditions of use.
When your order is placed, we'll send you an e-mail message acknowledging receipt of your order. If you choose to pay using an electronic payment method (credit card, debit card or net banking), you will be directed to your bank's website to complete your payment. Your contract to purchase an item will not be complete until we receive your electronic payment and dispatch your item. If you choose to pay using Pay on Delivery (POD), you can pay using cash/card/net banking when you receive your item.
See Boxdelight's.in's Return Policy.
Back to cart
        </p>

        <br />

        <p>
          When your order is placed, we will send
          you a confirmation message.
        </p>

        <br />

        <p style={styles.link}>
          Back to cart
        </p>
      </div>

      {/* PRICE DETAILS */}
      <div style={styles.card}>

        <div style={styles.row}>
          <span>Items:</span>
          <span>₹{total}</span>
        </div>

        <div style={styles.row}>
          <span>Delivery:</span>

          <span style={{ color: "green" }}>
            FREE
          </span>
        </div>

        <div style={styles.row}>
          <span>Cash on Delivery fee</span>
          <span>₹{cod}</span>
        </div>

        <hr />

        <div style={styles.row}>
          <h2>Order Total:</h2>
          <h2>₹{orderTotal}</h2>
        </div>

      </div>

      {/* PLACE ORDER */}
      <div style={styles.bottom}>
        <button

  style={styles.placeOrderBtn}

 onClick={() => {
  if (!address) {
    alert("Please add a delivery address");
    navigate("/checkout");
    return;
  }

  localStorage.setItem(
  "orderSuccessProduct",
  JSON.stringify({
    ...cart[0],
    image: cart[0].image
  })
);
  localStorage.setItem(
    `orderSuccessAddress:${userKey}`,
    JSON.stringify(address)
  );
  navigate("/OrderSuccess");

}}
>
  Place Order
</button>
      </div>
<div style={styles.recommendSection}>
  <h2 style={styles.recommendTitle}>Inspired by your cart</h2>

  <div style={styles.productsGrid}>

    <div style={styles.recommendProductCard}>
      <img src={box1} alt="" style={styles.productImage} />
      <h3>Glow Essential Box</h3>
      <p style={styles.productPrice}>₹499</p>
      <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
    </div>

    <div style={styles.recommendProductCard}>
      <img src={box2} alt="" style={styles.productImage} />
      <h3>Brightening & Glow Box</h3>
      <p style={styles.productPrice}>₹599</p>
      <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
    </div>

    <div style={styles.recommendProductCard}>
      <img src={box4} alt="" style={styles.productImage} />
      <h3>Scalp Detox Box</h3>
      <p style={styles.productPrice}>₹549</p>
      <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
    </div>
<div style={styles.recommendProductCard}>
  <img src={box5} alt="" style={styles.productImage} />
  <h3>Anti Aging Repair Box</h3>
  <p style={styles.productPrice}>₹597</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.recommendProductCard}>
  <img src={box6} alt="" style={styles.productImage} />
  <h3>Acne Control Box</h3>
  <p style={styles.productPrice}>₹399</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.recommendProductCard}>
  <img src={box7} alt="" style={styles.productImage} />
  <h3>Wellness Treat Box</h3>
  <p style={styles.productPrice}>₹399</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>
<div style={styles.recommendProductCard}>
  <img src={box8} alt="" style={styles.productImage} />
  <h3>Spa Retreat Box</h3>
  <p style={styles.productPrice}>₹699</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.recommendProductCard}>
  <img src={box9} alt="" style={styles.productImage} />
  <h3>Makeover Box</h3>
  <p style={styles.productPrice}>₹749</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.recommendProductCard}>
  <img src={box11} alt="" style={styles.productImage} />
  <h3>Haircare Control Box</h3>
  <p style={styles.productPrice}>₹649</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.recommendProductCard}>
  <img src={box12} alt="" style={styles.productImage} />
  <h3>Frizz Control Box</h3>
  <p style={styles.productPrice}>₹899</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.recommendProductCard}>
  <img src={box13} alt="" style={styles.productImage} />
  <h3>Hair Growth Boost Box</h3>
  <p style={styles.productPrice}>₹499</p>
  <button style={styles.buyBtn} onClick={() => navigate("/products")}>Buy Now</button>
</div>

<div style={styles.recommendProductCard}>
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

const styles = {
  container: {
  background: "#f3f3f3",
  minHeight: "100vh",
  padding: "30px",
  paddingBottom: "120px"
},

 
instruction: {
  marginTop: "15px",
  background: "#fff8e1",
  padding: "10px",
  borderRadius: "8px",
  color: "#444"
},
 

  card: {
    background: "#fff",
    margin: "15px",
    padding: "20px",
    borderRadius: "10px"
  },

  link: {
    color: "#007185",
    marginTop: "10px",
    cursor: "pointer"
  },

  delivery: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
    marginTop: "20px"
  },

  circle: {
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#1565c0"
  },

  productCard: {
  background: "#fff",
  margin: "15px",
  padding: "20px",
  borderRadius: "10px",

  display: "flex",
  flexDirection: "column",

  alignItems: "center",
  textAlign: "center"
},

  productImg: {
    width: "250px",
    height: "250px",
    objectFit: "cover",
    borderRadius: "10px"
  },

  offer: {
    background: "#c2185b",
    color: "#fff",
    display: "inline-block",
    padding: "5px 10px",
    borderRadius: "5px",
    marginTop: "10px"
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

recommendProductCard: {
  background: "#fff",
  borderRadius: "20px",
  overflow: "hidden",
  paddingBottom: "20px",
  textAlign: "center"
},

productImage: {
  width: "100%",
  height: "300px",
  objectFit: "cover"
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
plan: {
  color: "#f59e0b",
  fontWeight: "bold"
},

subscriptionText: {
  color: "#444",
  marginTop: "8px",
  fontSize: "15px"
},

deliveryText: {
  color: "#1565c0",
  fontWeight: "bold",
  marginTop: "5px"
},
  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginTop: "20px",
    border: "3px solid #facc15",
    width: "fit-content",
    padding: "10px 20px",
    borderRadius: "50px",
    marginLeft: "auto",
    marginRight: "auto",
  },

  qtyBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "20px"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px"
  },

  bottom: {
    position: "fixed",
    bottom: 0,
    left: 0,
    width: "100%",
    background: "#fff",
    padding: "15px",
    boxShadow: "0 -2px 10px rgba(0,0,0,0.1)"
  },

 placeOrderBtn: {
  width: "100%",
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "18px",
  borderRadius: "16px",
  fontSize: "20px",
  fontWeight: "700",
  cursor: "pointer",
  marginTop: "25px",
  boxShadow: "0 4px 14px rgba(245,158,11,0.35)",
  transition: "0.3s"
},
};

export default PlaceOrder;
