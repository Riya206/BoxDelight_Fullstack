import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  FaBoxOpen,
  FaChartBar,
  FaCog,
  FaHome,
  FaRupeeSign,
  FaSearch,
  FaShoppingBag,
  FaTags,
  FaUsers,
  FaFileAlt,
  FaBell,
  FaChevronDown
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import AdminPagination from "../components/AdminPagination";
import AdminPageActions from "../components/AdminPageActions";
import logo from "../assets/logo.png";

const filters = [
  "All",
  "Ordered",
  "Confirmed",
  "Shipped",
  "Out For Delivery",
  "Delivered",
  "Cancelled",
];

const statusOptions = [
  "Ordered",
  "Confirmed",
  "Shipped",
  "Out For Delivery",
  "Delivered",
  "Cancelled"
];

const AdminOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [openStatusMenu, setOpenStatusMenu] = useState(null);
  const pageSize = 8;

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
      window.alert("Failed to load orders");
    }
  };

  const getDisplayStatus = (status) => {
    const value = (status || "").trim().replaceAll("_", " ").toUpperCase();

    if (value === "DELIVERED" || value === "COMPLETED") return "Delivered";
    if (value === "OUT FOR DELIVERY") return "Out For Delivery";
    if (value === "SHIPPED" || value === "PACKED") return "Shipped";
    if (value === "CONFIRMED" || value === "PROCESSING") return "Confirmed";
    if (value === "CANCELLED" || value === "CANCELED") return "Cancelled";
    return "Ordered";
  };

  const getOrderDateValue = (order) => {
    const dateValue =
      order.createdAt ||
      order.orderDate ||
      order.date ||
      order.updatedAt;
    const dateTime = dateValue ? new Date(dateValue).getTime() : NaN;

    return Number.isNaN(dateTime) ? null : dateTime;
  };

  const filteredOrders = useMemo(() => {
    const searchValue = search.toLowerCase();

    return orders
      .map((order, index) => ({ order, index }))
      .filter(({ order }) => {
        const status = getDisplayStatus(order.paymentStatus);
        const matchesStatus =
          activeFilter === "All" || status === activeFilter;
        const matchesSearch =
          !searchValue ||
          (order.id || "").toLowerCase().includes(searchValue) ||
          (order.customerEmail || "").toLowerCase().includes(searchValue) ||
          (order.boxName || "").toLowerCase().includes(searchValue) ||
          status.toLowerCase().includes(searchValue);

        return matchesStatus && matchesSearch;
      })
      .sort((first, second) => {
        const firstDate = getOrderDateValue(first.order);
        const secondDate = getOrderDateValue(second.order);

        if (firstDate !== null && secondDate !== null) {
          return secondDate - firstDate;
        }

        if (firstDate !== null) return -1;
        if (secondDate !== null) return 1;

        return second.index - first.index;
      })
      .map(({ order }) => order);
  }, [orders, search, activeFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, activeFilter]);

  const orderPageCount = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const safeOrderPage = Math.min(currentPage, orderPageCount);
  const paginatedOrders = filteredOrders.slice(
    (safeOrderPage - 1) * pageSize,
    safeOrderPage * pageSize
  );

  const counts = {
    total: orders.length,
    pending: orders.filter(
      (order) => !["Delivered", "Cancelled"].includes(
        getDisplayStatus(order.paymentStatus)
      )
    ).length,
    completed: orders.filter(
      (order) => getDisplayStatus(order.paymentStatus) === "Delivered"
    ).length
  };

  const getStatusStyle = (status) => {
    if (status === "Delivered") return styles.completed;
    if (status === "Cancelled") return styles.cancelled;
    if (["Confirmed", "Shipped", "Out For Delivery"].includes(status)) {
      return styles.processing;
    }
    return styles.pending;
  };

  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(
        `http://localhost:8080/admin/orders/${orderId}/status`,
        null,
        {
          params: {
            status
          }
        }
      );

      window.alert("Order status updated");
      fetchOrders();
    } catch (error) {
      console.log(error);
      window.alert("Failed to update order status");
    }
  };

  const escapeCsv = (value) =>
    `"${String(value ?? "").replaceAll('"', '""')}"`;

  const exportOrders = () => {
    const headers = [
      "Order ID",
      "Customer",
      "Product",
      "Total Amount",
      "Status"
    ];

    const rows = filteredOrders.map((order) => [
      `#${(order.id || "").slice(-6)}`,
      order.customerEmail || "-",
      order.boxName || "-",
      order.amount || 0,
      getDisplayStatus(order.paymentStatus)
    ]);

    const csvContent = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const fileFilter =
      activeFilter.toLowerCase().replaceAll(" ", "-");

    link.href = url;
    link.download = `${fileFilter}-orders-report.csv`;
    link.click();
    URL.revokeObjectURL(url);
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
            <img
              src={logo}
              alt="logo"
              style={styles.logoImage}
            />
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
          <button style={styles.activeBtn} onClick={() => navigate("/admin-orders")}>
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
          <button style={styles.menuBtn} onClick={() => navigate("/admin-analytics")}>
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
          Orders
        </h1>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div>
              <h3 style={styles.cardTitle}>
                Total Orders
              </h3>
              <h2 style={styles.statValue}>{counts.total}</h2>
            </div>
          </div>

          <div style={styles.statCard}>

            <div>
              <h3 style={styles.cardTitle}>
                Pending Orders
              </h3>
              <h2 style={styles.statValue}>{counts.pending}</h2>
            </div>
          </div>

          <div style={styles.statCard}>
            
            <div>
              <h3 style={styles.cardTitle}>
                Completed Orders
              </h3>
              <h2 style={styles.statValue}>{counts.completed}</h2>
            </div>
          </div>
        </div>

        <div style={styles.searchRow}>
          <div style={styles.searchBox}>
            <FaSearch />
            <input
              type="text"
              placeholder="Search orders..."
              style={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select style={styles.select}>
            <option>Last 30 Days</option>
          </select>
        </div>

        <div style={styles.filterRow}>
          {filters.map((filter) => (
            <button
              key={filter}
              style={
                activeFilter === filter
                  ? styles.activeFilter
                  : styles.filterBtn
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div style={styles.tableCard}>
          <div style={styles.tableTop}>
            <h2>
              Orders
            </h2>
            <button
              style={styles.exportBtn}
              onClick={exportOrders}
            >
              Export
            </button>
          </div>

          <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Order ID</th>
                <th style={styles.th}>Customer</th>
                <th style={styles.th}>Product</th>
                <th style={styles.th}>Total Amount</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td style={styles.emptyTd} colSpan="6">
                    No orders found
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((order) => {
                  const status = getDisplayStatus(order.paymentStatus);

                  return (
                    <tr key={order.id}>
                      <td style={styles.td}>
                        #{(order.id || "").slice(-6)}
                      </td>
                      <td style={styles.td}>
                        {order.customerEmail || "-"}
                      </td>
                      <td style={styles.td}>
                        {order.boxName || "-"}
                      </td>
                      <td style={styles.td}>
                        ₹{order.amount || 0}
                      </td>
                      <td style={styles.td}>
                        <span style={getStatusStyle(status)}>
                          {status}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <StatusDropdown
                          orderId={order.id}
                          status={status}
                          isOpen={openStatusMenu === order.id}
                          onToggle={() =>
                            setOpenStatusMenu(
                              openStatusMenu === order.id ? null : order.id
                            )
                          }
                          onClose={() => setOpenStatusMenu(null)}
                          onSelect={(option) => {
                            setOpenStatusMenu(null);
                            updateStatus(
                              order.id,
                              option.toUpperCase().replaceAll(" ", "_")
                            );
                          }}
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
          </div>

          <AdminPagination
            page={safeOrderPage}
            pageSize={pageSize}
            totalItems={filteredOrders.length}
            onPageChange={setCurrentPage}
            label="orders"
          />
        </div>
      </main>
    </div>
  );
};

export default AdminOrders;

const StatusDropdown = ({
  status,
  isOpen,
  onToggle,
  onClose,
  onSelect
}) => {
  const [hoveredOption, setHoveredOption] = useState(null);

  return (
    <div
      style={styles.statusDropdown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        style={styles.actionSelect}
        onClick={onToggle}
      >
        <span>{status}</span>
        <FaChevronDown
          style={{
            ...styles.statusChevron,
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)"
          }}
        />
      </button>

      {isOpen && (
        <div style={styles.statusMenu}>
          {statusOptions.map((option) => {
            const isHovered = hoveredOption === option;

            return (
              <button
                key={option}
                type="button"
                style={{
                  ...styles.statusOption,
                  ...(isHovered ? styles.statusOptionHover : {})
                }}
                onMouseEnter={() => setHoveredOption(option)}
                onMouseLeave={() => setHoveredOption(null)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => onSelect(option)}
              >
                {option}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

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
    color: "#000",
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
    color: "#111",
    fontSize: "16px"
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
    fontSize: "38px",
    marginBottom: "30px",
    color: "#111"
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px"
  },

  statCard: {
    background: "white",
    borderRadius: "14px",
    padding: "18px 20px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
    minHeight: "104px"
  },

  icon: {
    fontSize: "32px",
    color: "#d89a3d"
  },

  statIcon: {
    fontSize: "28px",
    color: "#d89a3d"
  },

  cardTitle: {
    margin: 0,
    color: "#777"
  },
  statValue: {
    margin: "18px 0 0",
    fontSize: "28px",
    lineHeight: 1
  },

  searchRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    marginTop: "30px",
    flexWrap: "wrap"
  },

  searchBox: {
    flex: 1,
    background: "white",
    borderRadius: "12px",
    padding: "14px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "15px"
  },

  select: {
    border: "none",
    borderRadius: "12px",
    padding: "14px",
    background: "white",
    minWidth: "160px"
  },

  filterRow: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
    flexWrap: "wrap"
  },

  activeFilter: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  },

  filterBtn: {
    background: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    color: "#666"
  },

  tableCard: {
    background: "white",
    marginTop: "30px",
    borderRadius: "20px",
    padding: "25px"
  },

  tableTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px"
  },

  exportBtn: {
    width: "104px",
    height: "46px",
    background: "#f3e7d8",
    color: "#111",
    border: "none",
    padding: "0 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px"
  },

  table: {
    width: "100%",
    minWidth: "780px",
    borderCollapse: "collapse"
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
    borderBottom: "1px solid #eee"
  },

  td: {
    padding: "18px 16px",
    borderBottom: "1px solid #f1f1f1",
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
  },

  statusDropdown: {
    position: "relative",
    display: "inline-block",
    minWidth: "170px"
  },

  actionSelect: {
    width: "100%",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "8px 10px",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    cursor: "pointer",
    color: "#111",
    fontSize: "15px",
    textAlign: "left"
  },

  statusChevron: {
    color: "#555",
    width: "12px",
    height: "12px",
    flexShrink: 0,
    transition: "transform 0.16s ease"
  },

  statusMenu: {
    position: "absolute",
    top: "calc(100% + 4px)",
    left: 0,
    zIndex: 20,
    width: "100%",
    background: "#fff",
    border: "1px solid #999",
    boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
    overflow: "hidden"
  },

  statusOption: {
    width: "100%",
    border: "none",
    background: "#fff",
    color: "#111",
    padding: "8px 12px",
    display: "block",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "15px"
  },

  statusOptionHover: {
    background: "#f59e0b",
    color: "#fff"
  }
};
