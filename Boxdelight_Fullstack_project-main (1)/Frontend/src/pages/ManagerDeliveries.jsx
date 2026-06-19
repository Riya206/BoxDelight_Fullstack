import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ManagerOperationsLayout, { managerPanelStyles as panel } from "../components/ManagerOperationsLayout";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 6;

const normalize = (value) => (value || "Ordered").replaceAll("_", " ").toLowerCase();
const titleCase = (value) => normalize(value).replace(/\b\w/g, (letter) => letter.toUpperCase());

const ManagerDeliveries = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    axios
      .get("http://localhost:8080/admin/orders")
      .then((response) => setOrders(response.data || []))
      .catch(() => setOrders([]));
  }, []);

  const deliveries = useMemo(() => {
    const query = search.toLowerCase();
    return orders.filter((order) => {
      const status = normalize(order.paymentStatus || order.status);
      const haystack = `${order.id} ${order._id} ${order.orderId} ${order.customerEmail} ${order.customerName} ${order.boxName} ${status}`.toLowerCase();
      return !status.includes("cancel") && (!query || haystack.includes(query));
    });
  }, [orders, search]);

  useEffect(() => setCurrentPage(1), [search]);

  const paginatedDeliveries = deliveries.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <ManagerOperationsLayout
      active="Deliveries"
      title="Deliveries"
      subtitle="Monitor every active shipment and its current stage."
    >
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search delivery, customer, or box"
        style={styles.search}
      />

      <section style={panel.grid}>
        {deliveries.length ? (
          paginatedDeliveries.map((order) => {
            const orderKey = order.id || order._id || order.orderId;
            return (
              <article
                key={orderKey}
                style={styles.deliveryCard}
                onClick={() => navigate(`/manager-deliveries/${orderKey}`)}
              >
                <div style={styles.row}>
                  <span style={panel.badge}>{titleCase(order.paymentStatus || order.status)}</span>
                  <strong>#{String(orderKey || "").slice(-6)}</strong>
                </div>
                <h3 style={styles.heading}>{order.boxName || "Subscription Box"}</h3>
                <p style={panel.muted}>{order.customerEmail || "Customer email unavailable"}</p>
                <p style={styles.amount}>Rs.{order.amount || order.totalAmount || order.total || 0}</p>
              </article>
            );
          })
        ) : (
          <div style={panel.card}>No active deliveries found.</div>
        )}
      </section>

      <Pagination
        currentPage={currentPage}
        totalItems={deliveries.length}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
      />
    </ManagerOperationsLayout>
  );
};

const styles = {
  search: {
    width: "100%",
    height: 46,
    border: "1px solid #d4d4d8",
    borderRadius: 9,
    padding: "0 15px",
    marginBottom: 20,
    boxSizing: "border-box",
  },
  deliveryCard: {
    ...panel.card,
    cursor: "pointer",
    transition: "transform 0.18s ease, box-shadow 0.18s ease",
  },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  heading: { margin: "18px 0 8px" },
  amount: { margin: "18px 0 0", fontWeight: 800, fontSize: 20 },
};

export default ManagerDeliveries;
