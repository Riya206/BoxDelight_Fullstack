import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaBoxOpen,
  FaChevronRight,
  FaRegStar,
  FaSearch,
  FaStar
} from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";
import { resolveProductImage } from "../utils/productImage";
import box1 from "../assets/box1.png";

const FILTERS = [
  "All",
  "Ordered",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled"
];

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const navigate = useNavigate();

  const user = useMemo(
    () => JSON.parse(localStorage.getItem("user")) || {},
    []
  );

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  const fetchOrders = async () => {
    try {
      if (!user?.email) {
        setOrders([]);
        return;
      }

      const response = await axios.get(
        `http://localhost:8080/orders?email=${user.email}`
      );

      setOrders(response.data || []);
    } catch (error) {
      console.log(error);
      setOrders([]);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:8080/products");
      setProducts(response.data || []);
    } catch (error) {
      console.log(error);
      setProducts([]);
    }
  };

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return orders.filter((order) => {
      const status = getOrderStatus(order);
      const matchesFilter =
        activeFilter === "All" || status === activeFilter;
      const searchable = [
        order.id,
        order.boxName,
        order.customerEmail,
        user.name,
        user.email,
        order.amount,
        status
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesFilter && searchable.includes(query);
    });
  }, [activeFilter, orders, search, user.email, user.name]);

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <div style={styles.accountLayout}>
        <AccountDashboard />

        <main style={styles.container}>
          <section style={styles.header}>
            <div>
              <p style={styles.eyebrow}>MY ORDERS</p>
              <h1 style={styles.title}>Your Orders</h1>
              <p style={styles.subtitle}>
                Search, track, and review the boxes you have ordered.
              </p>
            </div>

            <div style={styles.headerStat}>
              <FaBoxOpen />
              <span>{orders.length}</span>
              <small>Total Orders</small>
            </div>
          </section>

          <section style={styles.controls}>
            <div style={styles.searchBox}>
              <FaSearch style={styles.searchIcon} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by customer, product, or order ID"
                style={styles.searchInput}
              />
            </div>

            <div style={styles.filterWrap}>
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  style={{
                    ...styles.filterBtn,
                    ...(activeFilter === filter
                      ? styles.filterBtnActive
                      : {})
                  }}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </section>

          <section style={styles.ordersList}>
            {filteredOrders.length === 0 ? (
              <div style={styles.emptyCard}>
                <FaBoxOpen style={styles.emptyIcon} />
                <h2>No orders found</h2>
                <p>
                  Orders you place from this account will appear here with
                  tracking and review options.
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <OrderCard
                  key={order.id || `${order.boxName}-${order.amount}`}
                  order={order}
                  product={findProductForOrder(products, order)}
                  user={user}
                  navigate={navigate}
                  showSoldTo={activeFilter === "Delivered"}
                />
              ))
            )}
          </section>
        </main>
      </div>

      <UserFooter />
    </div>
  );
};

const OrderCard = ({ order, product, user, navigate, showSoldTo }) => {
  const status = getOrderStatus(order);
  const orderId = getOrderId(order);
  const delivered = status === "Delivered";
  const review = getSavedReview(order.boxName, user.email);
  const reviewRating = Number(review?.rating || 0);
  const productForNavigation = product || buildFallbackProduct(order);

  return (
    <article style={styles.orderCard}>
      <div style={styles.orderTop}>
        <div>
          <p style={styles.orderDate}>{getDisplayDate(order)}</p>
          <p style={styles.orderMeta}>
            Order ID <b>#{orderId}</b>
          </p>
        </div>

        {showSoldTo && (
          <div style={styles.soldTo}>
            Sold to <b>{user?.name || user?.email || "Customer"}</b>
          </div>
        )}
      </div>

      <div style={styles.productRow}>
        <img
          src={getProductImage(product)}
          alt={order.boxName}
          style={styles.productImage}
        />

        <div style={styles.productInfo}>
          <span style={styles.boxLabel}>BoxDelight</span>
          <h2 style={styles.productName}>{order.boxName}</h2>
          <p style={styles.statusLine}>
            <span
              style={{
                ...styles.statusDot,
                background: getStatusColor(status)
              }}
            />
            {status === "Delivered"
              ? "Delivered successfully"
              : `${status} order`}
          </p>
        </div>

        <div style={styles.priceColumn}>
          <h3 style={styles.price}>{"\u20B9"}{order.amount}</h3>
          <div style={styles.trackActions}>
            <button
              type="button"
              style={styles.trackBtn}
              onClick={() =>
                navigate("/trackorder", {
                  state: { order }
                })
              }
            >
              Track Order
            </button>

            <button
              type="button"
              style={styles.arrowBtn}
              aria-label="Open order details"
              onClick={() =>
                navigate("/order-details", {
                  state: {
                    order,
                    product: productForNavigation
                  }
                })
              }
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>

      <div style={styles.reviewRow}>
        <div>
          <p style={styles.reviewText}>
            {review
              ? review.comment
              : delivered
                ? "We are glad you received your box!"
                : "Your box is on the way."}
          </p>
          <div style={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) =>
              star <= reviewRating ? (
                <FaStar key={star} />
              ) : (
                <FaRegStar key={star} />
              )
            )}
          </div>
        </div>

        <button
          type="button"
          style={delivered ? styles.reviewBtn : styles.disabledReviewBtn}
          onClick={() =>
            delivered &&
            navigate(`/product/${productForNavigation.id || "review"}`, {
              state: {
                product: productForNavigation,
                focusReview: true
              }
            })
          }
        >
          {review
            ? "Edit Review"
            : delivered
              ? "Review Your Box"
              : "Review after delivery"}
        </button>
      </div>
    </article>
  );
};

const getOrderStatus = (order) => {
  const status = String(order?.paymentStatus || "Ordered").toUpperCase();

  if (status === "DELIVERED" || status === "COMPLETED") return "Delivered";
  if (status === "CANCELLED" || status === "CANCELED") return "Cancelled";
  if (status === "SHIPPED") return "Shipped";
  if (status === "PROCESSING" || status === "CONFIRMED") return "Processing";

  return "Ordered";
};

const getStatusColor = (status) => {
  if (status === "Delivered") return "#16a34a";
  if (status === "Cancelled") return "#ef4444";
  if (status === "Shipped") return "#f59e0b";
  if (status === "Processing") return "#0ea5e9";
  return "#f59e0b";
};

const findProductForOrder = (products, order) =>
  products.find(
    (product) =>
      (product.name || "").toLowerCase() ===
      (order.boxName || "").toLowerCase()
  );

const buildFallbackProduct = (order) => ({
  id: order?.id || "review",
  name: order?.boxName || "BoxDelight Box",
  price: order?.amount || 0,
  image: "box1.png",
  description:
    "A curated BoxDelight box prepared for your routine, gifting, or self-care moment.",
  items: [],
  options: []
});

const getProductImage = (product) => {
  return resolveProductImage(product?.image, box1);
};

const getSavedReview = (productName, email) => {
  if (!productName || !email) {
    return null;
  }

  return JSON.parse(
    localStorage.getItem(`orderReview:${email}:${productName}`)
  );
};

const getOrderId = (order) => {
  const id = order?.id ? String(order.id) : "BDORDER";
  return id.length > 12 ? id.slice(-12) : id;
};

const getDisplayDate = (order) => {
  const source = order?.createdAt || order?.orderDate || order?.date;

  if (source) {
    return new Date(source).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  return new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
};

export default OrdersPage;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f5"
  },

  accountLayout: {
    display: "flex",
    gap: "30px",
    padding: "40px",
    alignItems: "flex-start"
  },

  container: {
    flex: 1,
    minWidth: 0
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "24px",
    marginBottom: "28px"
  },

  eyebrow: {
    margin: "0 0 10px",
    color: "#777",
    fontSize: "14px",
    fontWeight: "700",
    letterSpacing: "0.04em"
  },

  title: {
    fontSize: "46px",
    margin: "0 0 8px"
  },

  subtitle: {
    color: "#666",
    fontSize: "16px",
    margin: 0
  },

  headerStat: {
    background: "#fff",
    minWidth: "145px",
    padding: "18px",
    borderRadius: "18px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "grid",
    gap: "6px",
    justifyItems: "center",
    color: "#f59e0b",
    fontSize: "24px"
  },

  controls: {
    background: "#fff",
    borderRadius: "22px",
    padding: "22px",
    marginBottom: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
  },

  searchBox: {
    height: "58px",
    border: "1px solid #ddd",
    borderRadius: "18px",
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "0 20px",
    marginBottom: "18px"
  },

  searchIcon: {
    color: "#b8b8b8",
    fontSize: "20px"
  },

  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "16px"
  },

  filterWrap: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap"
  },

  filterBtn: {
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
    color: "#555",
    borderRadius: "999px",
    padding: "12px 20px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "15px"
  },

  filterBtnActive: {
    background: "#fff7ed",
    borderColor: "#f59e0b",
    color: "#b45309"
  },

  ordersList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  orderCard: {
    background: "#fff",
    borderRadius: "22px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    border: "1px solid #f0f0f0"
  },

  orderTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    borderBottom: "1px solid #eeeeee",
    paddingBottom: "16px",
    marginBottom: "18px",
    color: "#555"
  },

  orderDate: {
    margin: "0 0 8px",
    fontSize: "18px",
    fontWeight: "700",
    color: "#222"
  },

  orderMeta: {
    margin: 0
  },

  soldTo: {
    textAlign: "right",
    alignSelf: "center",
    color: "#555"
  },

  productRow: {
    display: "grid",
    gridTemplateColumns: "110px 1fr auto",
    gap: "20px",
    alignItems: "center"
  },

  productImage: {
    width: "105px",
    height: "105px",
    objectFit: "contain",
    border: "1px solid #eeeeee",
    borderRadius: "14px",
    background: "#fff"
  },

  productInfo: {
    minWidth: 0
  },

  boxLabel: {
    display: "inline-block",
    background: "#fff7ed",
    color: "#b45309",
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "700",
    marginBottom: "10px"
  },

  productName: {
    fontSize: "25px",
    margin: "0 0 10px"
  },

  statusLine: {
    margin: 0,
    color: "#666",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "16px"
  },

  statusDot: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    display: "inline-block"
  },

  priceColumn: {
    textAlign: "right",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "14px"
  },

  price: {
    fontSize: "28px",
    margin: 0
  },

  trackBtn: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "12px 16px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px"
  },

  trackActions: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },

  arrowBtn: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    border: "1px solid #f59e0b",
    background: "#fff7ed",
    color: "#b45309",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px"
  },

  btnIcon: {
    fontSize: "12px"
  },

  reviewRow: {
    marginTop: "20px",
    paddingTop: "18px",
    borderTop: "1px solid #eeeeee",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px"
  },

  reviewText: {
    margin: "0 0 10px",
    color: "#333",
    fontWeight: "700"
  },

  stars: {
    display: "flex",
    gap: "10px",
    color: "#f59e0b",
    fontSize: "24px"
  },

  reviewBtn: {
    border: "1px solid #f59e0b",
    background: "#fff",
    color: "#b45309",
    padding: "12px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700"
  },

  disabledReviewBtn: {
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
    color: "#777",
    padding: "12px 18px",
    borderRadius: "12px",
    fontWeight: "700",
    cursor: "default"
  },

  emptyCard: {
    background: "#fff",
    borderRadius: "22px",
    padding: "36px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    textAlign: "center",
    color: "#555"
  },

  emptyIcon: {
    color: "#f59e0b",
    fontSize: "40px"
  }
};
