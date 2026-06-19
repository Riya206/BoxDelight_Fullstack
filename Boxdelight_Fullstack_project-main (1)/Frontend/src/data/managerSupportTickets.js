export const managerSupportTickets = [
  {
    id: "SUP-104",
    customerId: "CUS-1004",
    customerName: "Dhiya",
    customerEmail: "dhiya22@gmail.com",
    boxName: "Glow Essentials Box",
    productName: "Vitamin C Serum",
    subject: "Delivery status requested",
    message: "My order is still showing as shipped. Please confirm the expected delivery date and let me know whether there is any courier delay.",
    submittedAt: "12 June 2026, 10:20 AM",
    channel: "Email",
    status: "Open"
  },
  {
    id: "SUP-105",
    customerId: "CUS-1011",
    customerName: "Mithra",
    customerEmail: "mithra61@gmail.com",
    boxName: "Brightening & Glow",
    productName: "Vitamin E Moisturizer",
    subject: "Change upcoming delivery date",
    message: "I will not be available on the scheduled delivery day. Please move my next subscription delivery to the following week.",
    submittedAt: "12 June 2026, 11:45 AM",
    channel: "Email",
    status: "In Progress"
  },
  {
    id: "SUP-106",
    customerId: "CUS-1023",
    customerName: "Priya",
    customerEmail: "priya777@gmail.com",
    boxName: "Wellness Treat Box",
    productName: "Aroma Candle",
    subject: "Payment confirmation required",
    message: "The payment was deducted from my account, but I did not receive a confirmation email. Please verify whether the order was placed successfully.",
    submittedAt: "11 June 2026, 4:05 PM",
    channel: "Email",
    status: "Resolved"
  }
];

export const getSupportTicketStatus = (ticket) => {
  const savedStatuses = JSON.parse(localStorage.getItem("managerSupportStatuses") || "{}");
  return savedStatuses[ticket.id] || ticket.status;
};

export const saveSupportTicketStatus = (ticketId, status) => {
  const savedStatuses = JSON.parse(localStorage.getItem("managerSupportStatuses") || "{}");
  localStorage.setItem(
    "managerSupportStatuses",
    JSON.stringify({ ...savedStatuses, [ticketId]: status })
  );
};
