import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import ManagerOperationsLayout, { managerPanelStyles as panel } from "../components/ManagerOperationsLayout";
import {
  formatUpdateDate,
  readSubscriptionUpdates
} from "../utils/subscriptionUpdates";

const ManagerSubscriptionUpdates = () => {
  const [filter, setFilter] = useState("All");
  const [updates, setUpdates] = useState(readSubscriptionUpdates());

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/subscription-updates"
        );
        setUpdates(response.data || []);
      } catch (error) {
        console.log(error);
        setUpdates(readSubscriptionUpdates());
      }
    };

    fetchUpdates();
  }, []);
  const filteredUpdates = useMemo(
    () =>
      filter === "All"
        ? updates
        : updates.filter((item) => item.status === filter),
    [filter, updates]
  );

  return (
    <ManagerOperationsLayout
      active="Subscription Updates"
      title="Subscription Updates"
      subtitle="Pause, skip, and delivery changes that affect daily schedules."
    >
      <section style={styles.filterRow}>
        {["All", "Cancelled", "Paused", "Skipped", "Updated"].map((item) => (
          <button
            key={item}
            type="button"
            style={filter === item ? styles.activeFilter : styles.filterBtn}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </section>

      <section style={{ ...panel.card, ...styles.tableCard }}>
        {filteredUpdates.length ? (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  {[
                    "Customer",
                    "Box",
                    "Action",
                    "Resume Date",
                    "Changed Date",
                    "Reason",
                    "Updated"
                  ].map((heading) => (
                    <th key={heading} style={styles.th}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUpdates.map((item) => (
                  <tr key={item.id}>
                    <td style={styles.td}>
                      <b>{item.customerName}</b>
                      <span style={styles.muted}>{item.customerEmail}</span>
                    </td>
                    <td style={styles.td}>{item.boxName}</td>
                    <td style={styles.td}><span style={styles.badge}>{item.actionLabel}</span></td>
                    <td style={styles.td}>{item.resumeDate || "-"}</td>
                    <td style={styles.td}>{item.changedDeliveryDate || "-"}</td>
                    <td style={styles.td}>{item.reason || "-"}</td>
                    <td style={styles.td}>{formatUpdateDate(item.updatedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={styles.empty}>No subscription schedule updates yet.</div>
        )}
      </section>
    </ManagerOperationsLayout>
  );
};

export default ManagerSubscriptionUpdates;

const styles = {
  filterRow: { display: "flex", gap: 10, marginBottom: 20 },
  filterBtn: { border: 0, background: "#fff", borderRadius: 10, padding: "10px 16px", cursor: "pointer", boxShadow: "0 3px 10px rgba(0,0,0,.04)" },
  activeFilter: { border: 0, background: "#f59e0b", color: "#fff", borderRadius: 10, padding: "10px 16px", cursor: "pointer", fontWeight: 800 },
  tableCard: { minHeight: 150 },
  tableWrap: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: 14, background: "#faf7f2", color: "#7c3f10" },
  td: { padding: 14, borderBottom: "1px solid #eee", verticalAlign: "top" },
  muted: { display: "block", color: "#6b7280", fontSize: 13, marginTop: 4 },
  badge: { display: "inline-flex", borderRadius: 999, padding: "6px 10px", background: "#fff7ed", color: "#f59e0b", fontWeight: 800 },
  empty: { padding: 35, textAlign: "center", color: "#6b7280" }
};
