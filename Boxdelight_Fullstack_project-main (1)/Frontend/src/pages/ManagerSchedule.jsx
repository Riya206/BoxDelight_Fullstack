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
];

const getDisplayStatus = (status) => {
  const value = String(status || "").trim().replaceAll("_", " ").toUpperCase();

  if (value === "DELIVERED" || value === "COMPLETED") return "Delivered";
  if (value === "OUT FOR DELIVERY") return "Out For Delivery";
  if (value === "SHIPPED" || value === "PACKED") return "Shipped";
  if (value === "CONFIRMED" || value === "PROCESSING") return "Confirmed";
  return "Ordered";
};

const getOrderStatus = (order) => getDisplayStatus(order.status || order.paymentStatus);

const ManagerSchedule = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    axios
      .get("http://localhost:8080/admin/orders")
      .then((response) =>
        setOrders(
          (response.data || []).filter(
            (order) => !String(order.status || order.paymentStatus || "").toUpperCase().includes("CANCEL")
          )
        )
      )
      .catch(() => setOrders([]));
  }, []);

  const filteredOrders = useMemo(() => {
    const searchValue = search.toLowerCase();

    return orders.filter((order) => {
      const status = getOrderStatus(order);
      const matchesStatus = activeFilter === "All" || status === activeFilter;
      const matchesSearch =
        !searchValue ||
        String(order.id || order.orderId || "").toLowerCase().includes(searchValue) ||
        String(order.customerEmail || order.customerName || "").toLowerCase().includes(searchValue) ||
        String(order.boxName || order.productName || "").toLowerCase().includes(searchValue) ||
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

  return (
    <ManagerOperationsLayout
      active="Schedule"
      title="Delivery Schedule"
      subtitle="Plan upcoming dispatch and delivery follow-ups."
    >
      <section style={styles.controls}>
        <div style={styles.searchBox}>
          <FaSearch style={styles.searchIcon} />
          <input
            style={styles.searchInput}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search scheduled delivery, customer, or box"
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
        <div style={styles.tableHeader}>
          <strong>Order</strong>
          <strong>Customer</strong>
          <strong>Box</strong>
          <strong>Current Stage</strong>
        </div>

        {paginatedOrders.length ? (
          paginatedOrders.map((order) => (
            <div key={order.id || order.orderId} style={styles.tableRow}>
              <span>#{String(order.id || order.orderId || "").slice(-6)}</span>
              <span>{order.customerEmail || order.customerName || "-"}</span>
              <span>{order.boxName || order.productName || "-"}</span>
              <span style={panel.badge}>{getOrderStatus(order)}</span>
            </div>
          ))
        ) : (
          <p style={panel.muted}>No scheduled deliveries available.</p>
        )}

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

const styles = {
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
  tableHeader: {
    display: "grid",
    gridTemplateColumns: "140px 1.4fr 1fr 180px",
    gap: 16,
    padding: "0 10px 14px",
    borderBottom: "1px solid #e5e7eb",
    color: "#7c5235",
  },
  tableRow: {
    display: "grid",
    gridTemplateColumns: "140px 1.4fr 1fr 180px",
    gap: 16,
    alignItems: "center",
    padding: "16px 10px",
    borderBottom: "1px solid #f0f0f0",
  },
};

export default ManagerSchedule;
