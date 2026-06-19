import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import ManagerOperationsLayout, { managerPanelStyles as panel } from "../components/ManagerOperationsLayout";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 6;

const titleCase = (value) =>
  (value || "Customer")
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const amountOf = (order) => Number(order.amount || order.totalAmount || order.total || 0);

const ManagerCustomers = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    axios.get("http://localhost:8080/admin/orders")
      .then((response) => setOrders(response.data || []))
      .catch(() => setOrders([]));
  }, []);

  const customers = useMemo(() => {
    const grouped = new Map();
    orders.forEach((order) => {
      const email = order.customerEmail || order.email || "customer@boxdelight.com";
      const existing = grouped.get(email) || {
        id: `CUS-${String(grouped.size + 101).padStart(3, "0")}`,
        email,
        name: order.customerName || order.name || titleCase(email.split("@")[0]),
        orders: 0,
        spent: 0,
        lastOrder: "",
        lastStatus: "",
      };
      existing.orders += 1;
      existing.spent += amountOf(order);
      existing.lastOrder = order.boxName || order.product || order.productName || existing.lastOrder;
      existing.lastStatus = order.paymentStatus || order.status || "Ordered";
      grouped.set(email, existing);
    });
    return Array.from(grouped.values());
  }, [orders]);

  const filtered = customers.filter((customer) => {
    const query = search.toLowerCase();
    return !query || `${customer.name} ${customer.email} ${customer.id} ${customer.lastOrder}`.toLowerCase().includes(query);
  });

  useEffect(() => setPage(1), [search]);

  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <ManagerOperationsLayout active="Customer Details" title="Customer Details" subtitle="Customer order information for support follow-ups.">
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search customer, email, customer ID, or box"
        style={styles.search}
      />
      <section style={panel.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Customer</th>
              <th style={styles.th}>Customer ID</th>
              <th style={styles.th}>Orders</th>
              <th style={styles.th}>Total Spent</th>
              <th style={styles.th}>Last Box</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((customer) => (
              <tr key={customer.email}>
                <td style={styles.td}>
                  <strong>{customer.name}</strong>
                  <div style={styles.muted}>{customer.email}</div>
                </td>
                <td style={styles.td}>{customer.id}</td>
                <td style={styles.td}>{customer.orders}</td>
                <td style={styles.td}>Rs.{customer.spent.toLocaleString("en-IN")}</td>
                <td style={styles.td}>{customer.lastOrder || "No box"}</td>
                <td style={styles.td}><span style={panel.badge}>{customer.lastStatus}</span></td>
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td style={styles.empty} colSpan="6">No customers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
      <Pagination currentPage={page} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
    </ManagerOperationsLayout>
  );
};

const styles = {
  search: { width: "100%", height: 46, border: "1px solid #d4d4d8", borderRadius: 9, padding: "0 15px", marginBottom: 20, boxSizing: "border-box" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: 14, background: "#faf7f2", color: "#7c4a25" },
  td: { padding: 14, borderBottom: "1px solid #e5e7eb", verticalAlign: "middle" },
  muted: { color: "#6b7280", fontSize: 13, marginTop: 4 },
  empty: { padding: 24, textAlign: "center", color: "#6b7280" },
};

export default ManagerCustomers;
