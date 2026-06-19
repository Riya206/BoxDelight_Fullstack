import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  FaBoxOpen,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaBell,
  FaHome,
  FaSearch,
  FaShoppingBag,
  FaTags,
  FaUsers
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import AdminPagination from "../components/AdminPagination";
import AdminPageActions from "../components/AdminPageActions";
import logo from "../assets/logo.png";

const AdminCustomers = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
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
      window.alert("Failed to load customers");
    }
  };

  const getCustomerName = (email) => {
    const namePart = (email || "customer")
      .split("@")[0]
      .replace(/[._-]+/g, " ");

    return namePart
      .split(" ")
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  };

  const getOrderTimestamp = (order) => {
    const value =
      order.lastActive ||
      order.lastLogin ||
      order.updatedAt ||
      order.createdAt ||
      order.orderDate ||
      order.date;

    if (!value) return null;

    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const getStoredCustomerActivity = (email) => {
    const emailKey = String(email || "").trim().toLowerCase();
    if (!emailKey) return { date: null, status: "Inactive", hasStored: false };

    const lastActive =
      localStorage.getItem(`lastActive:${emailKey}`) ||
      localStorage.getItem(`lastLogout:${emailKey}`) ||
      localStorage.getItem(`lastLogin:${emailKey}`);
    const parsedDate = lastActive ? new Date(lastActive) : null;
    const status = localStorage.getItem(`activityStatus:${emailKey}`);

    return {
      date: parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate : null,
      status: status === "active" ? "Active" : "Inactive",
      hasStored: Boolean(lastActive || status)
    };
  };

  const formatLastActive = (date) => {
    if (!date) return "No activity data";

    const diffMs = Date.now() - date.getTime();
    const minutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMs / 3600000);
    const days = Math.floor(diffMs / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
    if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const customers = useMemo(() => {
    const grouped = {};

    orders.forEach((order) => {
      const email = order.customerEmail || "unknown@boxdelight.com";
      const orderDate = getOrderTimestamp(order);
      const storedActivity = getStoredCustomerActivity(email);

      if (!grouped[email]) {
        grouped[email] = {
          name: getCustomerName(email),
          email,
          orders: 0,
          spent: 0,
          status: storedActivity.status,
          lastDate: storedActivity.date,
          hasStoredActivity: storedActivity.hasStored,
          last: "No activity data"
        };
      }

      grouped[email].orders += 1;
      grouped[email].spent += Number(order.totalAmount || order.amount) || 0;

      if (
        !grouped[email].hasStoredActivity &&
        orderDate &&
        (!grouped[email].lastDate || orderDate > grouped[email].lastDate)
      ) {
        grouped[email].lastDate = orderDate;
      }

      const status = (order.paymentStatus || "").toUpperCase();
      const isRecent =
        orderDate &&
        Date.now() - orderDate.getTime() <= 2 * 24 * 60 * 60 * 1000;

      if (
        !grouped[email].hasStoredActivity &&
        isRecent &&
        ["PAID", "PENDING", "PROCESSING"].includes(status)
      ) {
        grouped[email].status = "Active";
      }
    });

    return Object.values(grouped).map(({ hasStoredActivity, ...customer }) => ({
      ...customer,
      last: formatLastActive(customer.lastDate)
    }));
  }, [orders]);

  const filteredCustomers = customers.filter((customer) => {
    const searchValue = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(searchValue) ||
      customer.email.toLowerCase().includes(searchValue)
    );
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const customerPageCount = Math.max(1, Math.ceil(filteredCustomers.length / pageSize));
  const safeCustomerPage = Math.min(currentPage, customerPageCount);
  const paginatedCustomers = filteredCustomers.slice(
    (safeCustomerPage - 1) * pageSize,
    safeCustomerPage * pageSize
  );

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
          <button style={styles.menuBtn} onClick={() => navigate("/admin-orders")}>
            <FaBoxOpen />
            Orders
          </button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-products")}>
            <FaShoppingBag />
            Products
          </button>
          <button style={styles.activeBtn} onClick={() => navigate("/admin-customers")}>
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
          Customers
        </h1>

        <div style={styles.searchRow}>
          <div style={styles.searchBox}>
            <FaSearch />
            <input
              type="text"
              placeholder="Search customers..."
              style={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div style={styles.tableCard}>
          <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Customer</th>
                <th style={styles.th}>Orders</th>
                <th style={styles.th}>Total Spent</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Last Active</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td style={styles.emptyTd} colSpan="5">
                    No customers found
                  </td>
                </tr>
              ) : (
                paginatedCustomers.map((customer) => (
                  <tr key={customer.email}>
                    <td style={styles.td}>
                      <div style={styles.userBox}>
                        <div style={styles.avatar}>
                          {customer.name.charAt(0)}
                        </div>

                        <div>
                          <div style={styles.name}>
                            {customer.name}
                          </div>
                          <div style={styles.email}>
                            {customer.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td style={styles.td}>
                      {customer.orders}
                    </td>

                    <td style={styles.td}>
                      Rs.{customer.spent.toLocaleString("en-IN")}
                    </td>

                    <td style={styles.td}>
                      <span
                        style={
                          customer.status === "Active"
                            ? styles.activeStatus
                            : styles.inactiveStatus
                        }
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td style={styles.td}>
                      {customer.last}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          </div>

          <AdminPagination
            page={safeCustomerPage}
            pageSize={pageSize}
            totalItems={filteredCustomers.length}
            onPageChange={setCurrentPage}
            label="customers"
          />
        </div>
      </main>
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

  searchRow: {
    marginBottom: "25px"
  },

  searchBox: {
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

  tableCard: {
    background: "white",
    borderRadius: "20px",
    padding: "25px"
  },

  table: {
    width: "100%",
    minWidth: "720px",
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

  userBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  avatar: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "#d89a3d",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "18px"
  },

  name: {
    fontWeight: "600"
  },

  email: {
    fontSize: "13px",
    color: "#888"
  },

  activeStatus: {
    background: "#dce8c4",
    color: "#6c7b39",
    padding: "6px 12px",
    borderRadius: "10px"
  },

  inactiveStatus: {
    background: "#e8e1e1",
    color: "#777",
    padding: "6px 12px",
    borderRadius: "10px"
  }
};

export default AdminCustomers;
