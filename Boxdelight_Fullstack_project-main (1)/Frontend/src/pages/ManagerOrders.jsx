import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import ManagerOperationsLayout, {
  managerPanelStyles as panel,
} from "../components/ManagerOperationsLayout";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 8;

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
  "Cancelled",
];

const getOrderId = (order) => order.id || order._id || order.orderId || "";

const getDisplayStatus = (status) => {
  const value = String(status || "").trim().replaceAll("_", " ").toUpperCase();

  if (value === "DELIVERED" || value === "COMPLETED") return "Delivered";
  if (value === "OUT FOR DELIVERY") return "Out For Delivery";
  if (value === "SHIPPED" || value === "PACKED") return "Shipped";
  if (value === "CONFIRMED" || value === "PROCESSING") return "Confirmed";
  if (value === "CANCELLED" || value === "CANCELED") return "Cancelled";
  return "Ordered";
};

const getOrderStatus = (order) => getDisplayStatus(order.status || order.paymentStatus);

const getAmount = (order) =>
  Number(order.amount || order.totalAmount || order.total || 0);

const ManagerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://localhost:8080/admin/orders");
      setOrders(response.data || []);
    } catch (error) {
      console.log(error);
      window.alert("Failed to load orders");
    }
  };

  const filteredOrders = useMemo(() => {
    const searchValue = search.toLowerCase();

    return orders.filter((order) => {
      const status = getOrderStatus(order);
      const orderId = String(getOrderId(order)).toLowerCase();
      const customer = String(order.customerEmail || order.customerName || "").toLowerCase();
      const product = String(order.boxName || order.productName || "").toLowerCase();
      const matchesStatus = activeFilter === "All" || status === activeFilter;
      const matchesSearch =
        !searchValue ||
        orderId.includes(searchValue) ||
        customer.includes(searchValue) ||
        product.includes(searchValue) ||
        status.toLowerCase().includes(searchValue);

      return matchesStatus && matchesSearch;
    });
  }, [orders, search, activeFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, activeFilter]);

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const counts = {
    total: orders.length,
    pending: orders.filter(
      (order) => !["Delivered", "Cancelled"].includes(getOrderStatus(order))
    ).length,
    completed: orders.filter((order) => getOrderStatus(order) === "Delivered")
      .length,
  };

  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(`http://localhost:8080/admin/orders/${orderId}/status`, null, {
        params: { status },
      });

      window.alert("Order status updated");
      fetchOrders();
    } catch (error) {
      console.log(error);
      window.alert("Failed to update order status");
    }
  };

  const escapeHtml = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const exportOrders = () => {
    const headers = ["Order ID", "Customer", "Product", "Total Amount", "Status"];
    const rows = filteredOrders.map((order) => [
      `#${String(getOrderId(order)).slice(-6)}`,
      order.customerEmail || order.customerName || "-",
      order.boxName || order.productName || "-",
      `Rs.${getAmount(order).toLocaleString("en-IN")}`,
      getOrderStatus(order),
    ]);

    const reportTitle =
      activeFilter === "All"
        ? "All Orders Report"
        : `${activeFilter} Orders Report`;

    const tableRows = rows
      .map(
        (row) => `
          <tr>
            ${row.map((value) => `<td>${escapeHtml(value)}</td>`).join("")}
          </tr>
        `
      )
      .join("");

    const documentContent = `
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: Arial, sans-serif; color: #111; }
            h1 { font-size: 24px; margin-bottom: 16px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #999; padding: 8px; text-align: left; font-size: 12px; }
            th { background: #f2f2f2; font-weight: bold; }
          </style>
        </head>
        <body>
          <h1>${escapeHtml(reportTitle)}</h1>
          <table>
            <thead>
              <tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${tableRows || `<tr><td colspan="${headers.length}">No orders found</td></tr>`}
            </tbody>
          </table>
        </body>
      </html>
    `;

    const blob = new Blob([documentContent], {
      type: "application/msword;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeFilter.toLowerCase().replaceAll(" ", "-")}-orders-report.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ManagerOperationsLayout
      active="Orders"
      title="Orders"
      subtitle="Update customer order stages and keep deliveries moving."
    >
      <section style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div>
            <p style={styles.statLabel}>Total Orders</p>
            <strong style={styles.statValue}>{counts.total}</strong>
          </div>
        </div>
        <div style={styles.statCard}>
          <div>
            <p style={styles.statLabel}>Pending Orders</p>
            <strong style={styles.statValue}>{counts.pending}</strong>
          </div>
        </div>
        <div style={styles.statCard}>
          <div>
            <p style={styles.statLabel}>Completed Orders</p>
            <strong style={styles.statValue}>{counts.completed}</strong>
          </div>
        </div>
      </section>

      <section style={styles.controls}>
        <div style={styles.searchBox}>
          <FaSearch style={styles.searchIcon} />
          <input
            style={styles.searchInput}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search orders by customer, product, or order ID"
          />
        </div>
        <select style={styles.dateSelect} defaultValue="Last 30 Days">
          <option>Last 30 Days</option>
          <option>Last 7 Days</option>
          <option>All Time</option>
        </select>
      </section>

      <div style={styles.filterRow}>
        {filters.map((filter) => (
          <button
            key={filter}
            style={activeFilter === filter ? styles.activeFilter : styles.filterButton}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <section style={panel.card}>
        <div style={styles.tableTitleRow}>
          <h2 style={styles.tableTitle}>Orders</h2>
          <button style={panel.button} onClick={exportOrders}>
            Export
          </button>
        </div>

        <div style={styles.table}>
          <div style={styles.tableHeader}>
            <span>Order ID</span>
            <span>Customer</span>
            <span>Product</span>
            <span>Total Amount</span>
            <span>Status</span>
            <span>Action</span>
          </div>

          {paginatedOrders.length ? (
            paginatedOrders.map((order) => {
              const status = getOrderStatus(order);
              const orderId = getOrderId(order);

              return (
                <div key={orderId} style={styles.tableRow}>
                  <span>#{String(orderId).slice(-6)}</span>
                  <span>{order.customerEmail || order.customerName || "-"}</span>
                  <span>{order.boxName || order.productName || "-"}</span>
                  <span>Rs.{getAmount(order).toLocaleString("en-IN")}</span>
                  <span style={{ ...styles.statusBadge, ...getStatusStyle(status) }}>
                    {status}
                  </span>
                  <select
                    value={status}
                    onChange={(event) => updateStatus(orderId, event.target.value)}
                    style={styles.actionSelect}
                  >
                    {statusOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })
          ) : (
            <p style={panel.muted}>No orders found.</p>
          )}
        </div>

        <Pagination
          currentPage={currentPage}
          totalItems={filteredOrders.length}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
        />
      </section>
    </ManagerOperationsLayout>
  );
};

const getStatusStyle = (status) => {
  if (status === "Delivered") return styles.completed;
  if (status === "Cancelled") return styles.cancelled;
  if (["Confirmed", "Shipped", "Out For Delivery"].includes(status)) {
    return styles.processing;
  }
  return styles.pending;
};

const styles = {
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 18,
    marginBottom: 20,
  },
  statCard: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 22,
    display: "flex",
    alignItems: "center",
    gap: 18,
    boxShadow: "0 5px 18px rgba(0,0,0,.04)",
  },
  statLabel: { margin: "0 0 8px", color: "#6b7280", fontWeight: 700 },
  statValue: { fontSize: 26 },
  controls: {
    display: "grid",
    gridTemplateColumns: "1fr 170px",
    gap: 14,
    marginBottom: 14,
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    background: "#fff",
    borderRadius: 10,
    padding: "0 14px",
    border: "1px solid #e5e7eb",
  },
  searchIcon: { color: "#111827" },
  searchInput: {
    flex: 1,
    border: 0,
    outline: 0,
    padding: "15px 0",
    fontSize: 15,
    background: "transparent",
  },
  dateSelect: {
    border: "1px solid #e5e7eb",
    borderRadius: 10,
    padding: "0 14px",
    background: "#fff",
    outlineColor: "#f59e0b",
  },
  filterRow: { display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  filterButton: {
    border: 0,
    borderRadius: 9,
    padding: "10px 18px",
    background: "#fff",
    cursor: "pointer",
    color: "#374151",
  },
  activeFilter: {
    border: 0,
    borderRadius: 9,
    padding: "10px 18px",
    background: "#f59e0b",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 700,
  },
  tableTitleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  tableTitle: { margin: 0 },
  table: { overflowX: "auto" },
  tableHeader: {
    minWidth: 980,
    display: "grid",
    gridTemplateColumns: "150px 1.4fr 1.5fr 150px 150px 170px",
    gap: 16,
    padding: "14px 16px",
    background: "#f7f3ef",
    color: "#7c5235",
    fontWeight: 800,
  },
  tableRow: {
    minWidth: 980,
    display: "grid",
    gridTemplateColumns: "150px 1.4fr 1.5fr 150px 150px 170px",
    gap: 16,
    alignItems: "center",
    padding: "14px 16px",
    borderBottom: "1px solid #f0f0f0",
  },
  statusBadge: {
    width: "fit-content",
    padding: "6px 10px",
    borderRadius: 999,
    fontWeight: 700,
    fontSize: 13,
  },
  pending: { background: "#fff7ed", color: "#b45309" },
  processing: { background: "#fff7ed", color: "#b45309" },
  completed: { background: "#dcfce7", color: "#15803d" },
  cancelled: { background: "#fee2e2", color: "#dc2626" },
  actionSelect: {
    border: "1px solid #f4c27a",
    borderRadius: 8,
    padding: "9px 10px",
    background: "#fff",
    color: "#111827",
    outlineColor: "#f59e0b",
    accentColor: "#f59e0b",
    cursor: "pointer",
  },
};

export default ManagerOrders;
