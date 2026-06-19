import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  FaBoxOpen,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaBell,
  FaHome,
  FaRupeeSign,
  FaShoppingBag,
  FaTags,
  FaUsers
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import AdminPagination from "../components/AdminPagination";
import AdminPageActions from "../components/AdminPageActions";
import logo from "../assets/logo.png";

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const salesColors = [
  "#b7c48f",
  "#d8c68d",
  "#e7b24d",
  "#93a36f",
  "#c4c08d",
  "#dba845"
];
const orderColors = [
  "#7cc0d8",
  "#9fc7b5",
  "#66b7cf",
  "#d8c68d",
  "#97b37d",
  "#7cc0d8"
];

const AdminAnalytics = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [hoveredBar, setHoveredBar] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/admin/orders"
      );

      setOrders(response.data || []);
    } catch (error) {
      console.log(error);
      window.alert("Failed to load analytics");
    }
  };

  const totalSales = orders.reduce(
    (sum, order) => sum + (Number(order.amount) || 0),
    0
  );
  const totalOrders = orders.length;
  const totalCustomers = new Set(
    orders.map((order) => order.customerEmail).filter(Boolean)
  ).size;

  const getOrderDay = (order) => {
    const date = order.createdAt
      ? new Date(order.createdAt)
      : new Date();
    const label = date.toLocaleDateString("en-US", {
      weekday: "short"
    });

    return dayLabels.includes(label) ? label : "Sat";
  };

  const salesBars = useMemo(
    () =>
      dayLabels.map((day) => ({
        day,
        value: orders
          .filter((order) => getOrderDay(order) === day)
          .reduce((sum, order) => sum + (Number(order.amount) || 0), 0),
        orders: orders.filter((order) => getOrderDay(order) === day).length
      })),
    [orders]
  );

  const orderBars = useMemo(
    () =>
      dayLabels.map((day) => ({
        day,
        value: orders.filter((order) => getOrderDay(order) === day).length,
        sales: orders
          .filter((order) => getOrderDay(order) === day)
          .reduce((sum, order) => sum + (Number(order.amount) || 0), 0)
      })),
    [orders]
  );

  const maxSales = Math.max(
    ...salesBars.map((item) => item.value),
    1
  );
  const maxOrders = Math.max(
    ...orderBars.map((item) => item.value),
    1
  );
  const recentOrders = [...orders].reverse();
  const recentPageCount = Math.max(1, Math.ceil(recentOrders.length / pageSize));
  const safeRecentPage = Math.min(currentPage, recentPageCount);
  const paginatedRecentOrders = recentOrders.slice(
    (safeRecentPage - 1) * pageSize,
    safeRecentPage * pageSize
  );

  const getBarHeight = (value, max) =>
    `${Math.max(18, Math.round((value / max) * 170))}px`;

  const getDisplayStatus = (status) => {
    const value = (status || "").toUpperCase();

    if (value === "DELIVERED" || value === "COMPLETED") {
      return "Completed";
    }

    if (value === "CANCELLED" || value === "CANCELED") {
      return "Cancelled";
    }

    if (
      value === "PROCESSING" ||
      value === "SHIPPED" ||
      value === "PACKED"
    ) {
      return "Processing";
    }

    return "Pending";
  };

  const getStatusStyle = (status) => {
    if (status === "Completed") return styles.completed;
    if (status === "Cancelled") return styles.cancelled;
    if (status === "Processing") return styles.processing;
    return styles.pending;
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.alert("Logged out successfully");
    navigate("/signin");
  };

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <div style={styles.topSection}>
<div style={styles.logoBox} onClick={() => navigate("/")} role="button" tabIndex={0}>
            <img src={logo} alt="logo" style={styles.logoImage} />
            <h2 style={styles.logo}>
              BoxDelight
            </h2>
          </div>
        </div>

        <div style={styles.menu}>
          <button style={styles.menuBtn} onClick={() => navigate("/admin")}>
            <FaHome />
            Dashboard
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-orders")}>
            <FaBoxOpen />
            Orders
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-products")}>
            <FaShoppingBag />
            Products
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-customers")}>
            <FaUsers />
            Customers
          </button>
          <button style={styles.activeBtn} onClick={() => navigate("/admin-analytics")}>
            <FaChartBar />
            Analytics
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-categories")}>
            <FaTags />
            Categories
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-managers")}>
            <FaUsers />
            Managers
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-subscription-updates")}><FaBell />Subscription Updates</button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-reports")}>
            <FaFileAlt />
            Reports
          </button>
        </div>
      </div>

      <main style={styles.main}>
        <AdminPageActions />
        <h1 style={styles.title}>
          Analytics
        </h1>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div>
              <h3 style={styles.cardTitle}>Total Sales</h3>
              <h2 style={styles.cardValue}>
                ₹{totalSales.toLocaleString("en-IN")}
              </h2>
            </div>
          </div>

          <div style={styles.statCard}>
            <div>
              <h3 style={styles.cardTitle}>Total Orders</h3>
              <h2 style={styles.cardValue}>{totalOrders}</h2>
            </div>
          </div>

          <div style={styles.statCard}>
            <div>
              <h3 style={styles.cardTitle}>Total Customers</h3>
              <h2 style={styles.cardValue}>{totalCustomers}</h2>
            </div>
          </div>
        </div>

        <div style={styles.chartGrid}>
          <div style={styles.chartCard}>
            <div style={styles.chartTop}>
              <h2>Total Sales</h2>
            </div>

            <div style={styles.barChart}>
              {salesBars.map((item, index) => (
                <div
                  key={item.day}
                  style={styles.barItem}
                  onMouseEnter={() =>
                    setHoveredBar({
                      type: "sales",
                      day: item.day,
                      value: item.value,
                      orders: item.orders
                    })
                  }
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {hoveredBar?.type === "sales" &&
                    hoveredBar.day === item.day && (
                      <div style={styles.tooltip}>
                        <b>{item.day}</b>
                        <span>Sales: ₹{item.value}</span>
                        <span>Orders: {item.orders}</span>
                      </div>
                    )}

                  <div
                    style={{
                      ...styles.bar,
                      height: getBarHeight(item.value, maxSales),
                      background: salesColors[index],
                      transform:
                        hoveredBar?.type === "sales" &&
                        hoveredBar.day === item.day
                          ? "scaleY(1.06)"
                          : "scaleY(1)"
                    }}
                  ></div>
                  <span>{item.day}</span>
                  <small>₹{item.value}</small>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.chartCard}>
            <div style={styles.chartTop}>
              <h2>Total Orders</h2>
            </div>

            <div style={styles.barChart}>
              {orderBars.map((item, index) => (
                <div
                  key={item.day}
                  style={styles.barItem}
                  onMouseEnter={() =>
                    setHoveredBar({
                      type: "orders",
                      day: item.day,
                      value: item.value,
                      sales: item.sales
                    })
                  }
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {hoveredBar?.type === "orders" &&
                    hoveredBar.day === item.day && (
                      <div style={styles.tooltip}>
                        <b>{item.day}</b>
                        <span>Orders: {item.value}</span>
                        <span>Sales: ₹{item.sales}</span>
                      </div>
                    )}

                  <div
                    style={{
                      ...styles.bar,
                      height: getBarHeight(item.value, maxOrders),
                      background: orderColors[index],
                      transform:
                        hoveredBar?.type === "orders" &&
                        hoveredBar.day === item.day
                          ? "scaleY(1.06)"
                          : "scaleY(1)"
                    }}
                  ></div>
                  <span>{item.day}</span>
                  <small>{item.value}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.ordersCard}>
          <div style={styles.ordersTop}>
            <h2>Recent Orders</h2>
            <button
              style={styles.viewBtn}
              onClick={() => navigate("/admin-orders")}
            >
              View All
            </button>
          </div>

          <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Order ID</th>
                <th style={styles.th}>Customer</th>
                <th style={styles.th}>Total Amount</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Date</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.length === 0 ? (
                <tr>
                  <td style={styles.emptyTd} colSpan="5">
                    No orders found
                  </td>
                </tr>
              ) : (
                paginatedRecentOrders.map((order) => {
                  const status = getDisplayStatus(order.paymentStatus);

                  return (
                    <tr key={order.id}>
                      <td style={styles.td}>#{order.id?.slice(-6)}</td>
                      <td style={styles.td}>{order.customerEmail}</td>
                      <td style={styles.td}>₹{order.amount}</td>
                      <td style={styles.td}>
                        <span style={getStatusStyle(status)}>
                          {status}
                        </span>
                      </td>
                      <td style={styles.td}>
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString("en-IN")
                          : "Recent"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
          </div>

          <AdminPagination
            page={safeRecentPage}
            pageSize={pageSize}
            totalItems={recentOrders.length}
            onPageChange={setCurrentPage}
            label="orders"
          />
        </div>
      </main>
    </div>
  );
};

export default AdminAnalytics;

const styles = {
  page: {
    display: "flex",
    height: "100vh",
    overflow: "hidden",
    background: "#f1f1f1",
    fontFamily: "inherit"
  },

  sidebar: {
    width: "270px",
    height: "100vh",
    flexShrink: 0,
    position: "sticky",
    top: 0,
    boxSizing: "border-box",
    overflowY: "auto",
    background: "white",
    padding: "25px",
    borderRight: "1px solid #eee"
  },

  topSection: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "35px"
  },

  backBtn: {
    
    width: 28,
    height: 36,
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "22px",
    
    placeItems: "center",
    padding: 0,
    color: "#111",
    display: "none"
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    minWidth: 0
  },

  logoImage: {
    width: "32px",
    height: "32px",
    objectFit: "contain",
    flexShrink: 0
  },

  logo: {
    fontSize: "22px",
    fontWeight: "800",
    fontFamily: "Georgia, 'Times New Roman', serif",
    lineHeight: 1,
    margin: 0
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  activeBtn: {
    background: "#fff7ed",
    border: "none",
    padding: "14px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#f59e0b",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "16px"
  },

  menuBtn: {
    background: "#f9fafb",
    border: "none",
    padding: "14px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    fontSize: "16px",
    color: "#111"
  },

  logoutBtn: {
    width: "100%",
    marginTop: "40px",
    padding: "16px",
    border: "none",
    borderRadius: "14px",
    background: "#fff1f0",
    color: "#ef4444",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textAlign: "left"
  },

  main: {
    flex: 1,
    height: "100vh",
    minWidth: 0,
    overflowY: "auto",
    boxSizing: "border-box",
    padding: "30px"
  },

  title: {
    fontSize: "36px",
    color: "#111",
    marginBottom: "30px"
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px"
  },

  statCard: {
    background: "white",
    padding: "24px",
    borderRadius: "20px",
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },

  cardIcon: {
    fontSize: "34px",
    color: "#d89a3d"
  },

  cardTitle: {
    margin: 0,
    color: "#777"
  },

  cardValue: {
    margin: "8px 0"
  },

  chartGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
    marginTop: "25px"
  },

  chartCard: {
    background: "white",
    borderRadius: "20px",
    padding: "25px"
  },

  chartTop: {
    display: "flex",
    justifyContent: "space-between"
  },

  barChart: {
    height: "240px",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: "20px",
    padding: "10px"
  },

  barItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    minWidth: "48px",
    position: "relative",
    cursor: "pointer"
  },

  bar: {
    width: "45px",
    borderRadius: "10px 10px 0 0",
    transformOrigin: "bottom",
    transition: "transform 0.2s ease, filter 0.2s ease"
  },

  tooltip: {
    position: "absolute",
    bottom: "100%",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#111827",
    color: "#fff",
    borderRadius: "10px",
    padding: "10px 12px",
    minWidth: "130px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    fontSize: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.18)",
    zIndex: 5,
    marginBottom: "10px",
    pointerEvents: "none"
  },

  ordersCard: {
    background: "white",
    marginTop: "30px",
    borderRadius: "20px",
    padding: "25px"
  },

  ordersTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px"
  },

  viewBtn: {
    width: "104px",
    height: "46px",
    background: "#f3e7d8",
    border: "none",
    padding: "0 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px"
  },

  table: {
    width: "100%",
    minWidth: "760px",
    borderCollapse: "collapse",
    marginTop: "20px"
  },

  tableWrap: {
    width: "100%",
    overflowX: "auto"
  },

  th: {
    textAlign: "left",
    padding: "16px",
    background: "#faf7f3",
    color: "#7a5a43",
    fontSize: "15px",
    borderBottom: "1px solid #eee"
  },

  td: {
    padding: "18px 16px",
    borderBottom: "1px solid #f1f1f1",
    fontSize: "15px",
    color: "#444"
  },

  emptyTd: {
    padding: "28px",
    textAlign: "center",
    color: "#777"
  },

  completed: {
    background: "#e6f7e6",
    color: "#2d7a2d",
    padding: "6px 12px",
    borderRadius: "10px"
  },

  pending: {
    background: "#fff4d9",
    color: "#d99000",
    padding: "6px 12px",
    borderRadius: "10px"
  },

  cancelled: {
    background: "#ffe3dc",
    color: "#d04c2e",
    padding: "6px 12px",
    borderRadius: "10px"
  },

  processing: {
    background: "#dff3ff",
    color: "#1d77b3",
    padding: "6px 12px",
    borderRadius: "10px"
  }
};
