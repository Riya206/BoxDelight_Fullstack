import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ManagerOperationsLayout, { managerPanelStyles as panel } from "../components/ManagerOperationsLayout";
import Pagination from "../components/Pagination";
import { getSupportTicketStatus, managerSupportTickets } from "../data/managerSupportTickets";

const PAGE_SIZE = 6;

const ManagerSupport = () => {
  const navigate = useNavigate();
  const [tickets] = useState(() => managerSupportTickets.map((ticket) => ({
    ...ticket,
    status: getSupportTicketStatus(ticket)
  })));
  const [currentPage, setCurrentPage] = useState(1);
  const paginatedTickets = tickets.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <ManagerOperationsLayout active="Support" title="Customer Support" subtitle="Review customer questions and close resolved requests.">
      <section style={panel.grid}>
        {paginatedTickets.map((ticket) => (
          <article
            key={ticket.id}
            style={{ ...panel.card, cursor: "pointer" }}
            onClick={() => navigate(`/manager-support/${ticket.id}`)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                navigate(`/manager-support/${ticket.id}`);
              }
            }}
          >
            <div style={styles.row}><strong>{ticket.id}</strong><span style={panel.badge}>{ticket.status}</span></div>
            <h3 style={styles.heading}>{ticket.customerName}</h3>
            <p style={styles.customerId}>Customer ID: {ticket.customerId}</p>
            <p style={styles.email}>{ticket.customerEmail}</p>
            <p style={styles.subject}>{ticket.subject}</p>
            <span style={styles.viewText}>View complaint &gt;</span>
          </article>
        ))}
      </section>
      <Pagination currentPage={currentPage} totalItems={tickets.length} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
    </ManagerOperationsLayout>
  );
};

const styles = {
  row: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  heading: { margin: "18px 0 6px" },
  customerId: { margin: "0 0 5px", color: "#52525b", fontSize: 14 },
  email: { margin: "0 0 18px", color: "#6b7280", fontSize: 14 },
  subject: { margin: "0 0 18px", color: "#27272a" },
  viewText: { color: "#b45309", fontWeight: 700, fontSize: 14 }
};
export default ManagerSupport;
