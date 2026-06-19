import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ManagerOperationsLayout, { managerPanelStyles as panel } from "../components/ManagerOperationsLayout";
import {
  getSupportTicketStatus,
  managerSupportTickets,
  saveSupportTicketStatus
} from "../data/managerSupportTickets";

const ManagerSupportDetails = () => {
  const navigate = useNavigate();
  const { ticketId } = useParams();
  const ticket = managerSupportTickets.find((item) => item.id === ticketId);
  const [status, setStatus] = useState(() => ticket ? getSupportTicketStatus(ticket) : "Open");

  if (!ticket) {
    return (
      <ManagerOperationsLayout active="Support" title="Complaint Not Found" subtitle="This support request is unavailable.">
        <button style={panel.button} onClick={() => navigate("/manager-support")}>Back to Support</button>
      </ManagerOperationsLayout>
    );
  }

  const markResolved = () => {
    saveSupportTicketStatus(ticket.id, "Resolved");
    setStatus("Resolved");
    window.alert("Complaint marked as resolved");
  };

  return (
    <ManagerOperationsLayout active="Support" title="Complaint Details" subtitle={`Review the complete email complaint for ${ticket.id}.`}>
      <button style={styles.backLink} onClick={() => navigate("/manager-support")}>
        &lt; Back to complaints
      </button>

      <section style={styles.layout}>
        <article style={panel.card}>
          <div style={styles.topRow}>
            <div>
              <p style={styles.label}>Complaint ID</p>
              <h2 style={styles.ticketId}>{ticket.id}</h2>
            </div>
            <span style={panel.badge}>{status}</span>
          </div>

          <div style={styles.divider} />
          <p style={styles.label}>Subject</p>
          <h3 style={styles.subject}>{ticket.subject}</h3>
          <p style={styles.message}>{ticket.message}</p>

          <div style={styles.metaGrid}>
            <Detail label="Received through" value={ticket.channel} />
            <Detail label="Received on" value={ticket.submittedAt} />
            <Detail label="Box" value={ticket.boxName} />
            <Detail label="Product" value={ticket.productName} />
          </div>

          {status !== "Resolved" ? (
            <button style={{ ...panel.button, marginTop: 24 }} onClick={markResolved}>
              Mark Resolved
            </button>
          ) : (
            <p style={styles.resolvedText}>This complaint has been resolved.</p>
          )}
        </article>

        <aside style={panel.card}>
          <p style={styles.label}>Customer</p>
          <h3 style={styles.customerName}>{ticket.customerName}</h3>
          <Detail label="Customer ID" value={ticket.customerId} />
          <Detail label="Email" value={ticket.customerEmail} />
          <a style={styles.mailLink} href={`mailto:${ticket.customerEmail}?subject=Re: ${ticket.subject}`}>
            Reply by Email
          </a>
        </aside>
      </section>
    </ManagerOperationsLayout>
  );
};

const Detail = ({ label, value }) => (
  <div style={styles.detail}>
    <span style={styles.label}>{label}</span>
    <strong style={styles.value}>{value}</strong>
  </div>
);

const styles = {
  backLink: { border: 0, background: "transparent", padding: 0, marginBottom: 18, color: "#b45309", fontWeight: 700, cursor: "pointer" },
  layout: { display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(280px, 1fr)", gap: 20, alignItems: "start" },
  topRow: { display: "flex", justifyContent: "space-between", gap: 20, alignItems: "start" },
  label: { display: "block", margin: "0 0 6px", color: "#71717a", fontSize: 13, fontWeight: 600 },
  ticketId: { margin: 0, fontSize: 25 },
  divider: { height: 1, background: "#e5e7eb", margin: "20px 0" },
  subject: { margin: "0 0 14px", fontSize: 21 },
  message: { margin: 0, color: "#3f3f46", lineHeight: 1.75 },
  metaGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, marginTop: 24 },
  detail: { background: "#fafafa", border: "1px solid #eeeeee", borderRadius: 8, padding: 14, overflowWrap: "anywhere" },
  value: { color: "#27272a", fontSize: 14 },
  customerName: { margin: "0 0 18px", fontSize: 22 },
  mailLink: { display: "inline-block", marginTop: 18, padding: "11px 15px", borderRadius: 8, background: "#fff7ed", color: "#b45309", fontWeight: 700, textDecoration: "none" },
  resolvedText: { margin: "24px 0 0", color: "#15803d", fontWeight: 700 }
};

export default ManagerSupportDetails;
