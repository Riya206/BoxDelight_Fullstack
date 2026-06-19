import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaBoxOpen, FaChartBar, FaCog, FaDownload, FaFileAlt,
  FaBell, FaHome, FaShoppingBag, FaTags, FaUsers } from "react-icons/fa";
import logo from "../assets/logo.png";
import AdminPagination from "../components/AdminPagination";
import AdminPageActions from "../components/AdminPageActions";

const AdminReports = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [reportType, setReportType] = useState("Orders");
  const [range, setRange] = useState("Daily");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    axios.get("http://localhost:8080/admin/orders")
      .then((response) => setOrders(Array.isArray(response.data) ? response.data : []))
      .catch(() => setOrders([]));
  }, []);

  const reportOrders = useMemo(() => {
    if (!startDate || !endDate) return [];
    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T23:59:59`);
    return orders.filter((order) => {
      const value = order.createdAt || order.orderDate || order.date;
      if (!value) return true;
      const date = new Date(value);
      return date >= start && date <= end;
    });
  }, [orders, startDate, endDate]);

  const totalRevenue = reportOrders.reduce((sum, order) => sum + Number(order.totalAmount || order.amount || 0), 0);
  const customers = new Set(reportOrders.map((order) => order.customerEmail || order.email || order.customer).filter(Boolean)).size;
  const completed = reportOrders.filter((order) => String(order.status || "").toLowerCase() === "completed" || String(order.status || "").toLowerCase() === "delivered").length;

  const rows = reportOrders.map((order) => ({
    id: order.orderId || order.id || "-",
    customer: order.customerEmail || order.email || order.customerName || "Customer",
    product: order.productName || order.boxName || order.product || "Subscription Box",
    amount: Number(order.totalAmount || order.amount || 0),
    status: order.status || "Pending"
  }));

  useEffect(() => {
    setCurrentPage(1);
  }, [reportType, range, startDate, endDate]);

  const reportPageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const safeReportPage = Math.min(currentPage, reportPageCount);
  const paginatedRows = rows.slice((safeReportPage - 1) * pageSize, safeReportPage * pageSize);

  const exportCsv = () => {
    if (!rows.length) return alert("Select dates with report data first");
    const escape = (value) => `"${String(value).replaceAll('"', '""')}"`;
    const csv = reportType === "Analytics"
      ? [["Metric", "Value"], ["Total Orders", reportOrders.length], ["Revenue", totalRevenue], ["Customers", customers], ["Completed Orders", completed]].map((row) => row.map(escape).join(",")).join("\n")
      : ["Order ID,Customer,Product,Total Amount,Status", ...rows.map((row) => [row.id, row.customer, row.product, row.amount, row.status].map(escape).join(","))].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    link.download = `boxdelight-${reportType.toLowerCase()}-${range.toLowerCase()}-report.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const menu = [
    [FaHome, "Dashboard", "/admin"], [FaBoxOpen, "Orders", "/admin-orders"], [FaShoppingBag, "Products", "/admin-products"],
    [FaUsers, "Customers", "/admin-customers"], [FaChartBar, "Analytics", "/admin-analytics"], [FaTags, "Categories", "/admin-categories"],
    [FaUsers, "Managers", "/admin-managers"], [FaBell, "Subscription Updates", "/admin-subscription-updates"], [FaFileAlt, "Reports", "/admin-reports"]
  ];

  return <div style={styles.page}>
    <aside style={styles.sidebar}>
      <div style={styles.brandRow}><button type="button" style={styles.brandButton} onClick={() => navigate("/")}><img src={logo} alt="BoxDelight" style={styles.logo}/><strong style={styles.brand}>BoxDelight</strong></button></div>
      <nav style={styles.menu}>{menu.map(([Icon, label, path]) => <button key={label} style={label === "Reports" ? styles.activeMenu : styles.menuButton} onClick={() => navigate(path)}><Icon />{label}</button>)}</nav>
    </aside>
    <main style={styles.main}>
        <AdminPageActions />
      <p style={styles.eyebrow}>BUSINESS INTELLIGENCE</p><h1 style={styles.title}>Reports</h1>
      <section style={styles.controls}>
        <label style={styles.field}><span>Report Type</span><select value={reportType} onChange={(e) => setReportType(e.target.value)} style={styles.input}><option>Orders</option><option>Analytics</option></select></label>
        <label style={styles.field}><span>Time Range</span><select value={range} onChange={(e) => setRange(e.target.value)} style={styles.input}><option>Daily</option><option>Weekly</option><option>Monthly</option></select></label>
        <label style={styles.field}><span>Start Date</span><input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} style={styles.input}/></label>
        <label style={styles.field}><span>End Date</span><input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} style={styles.input}/></label>
        <div style={styles.exportGroup}><button style={styles.csvButton} onClick={exportCsv}><FaDownload /> CSV</button></div>
      </section>

      {!startDate || !endDate ? <div style={styles.notice}>Select a start date and end date to generate a report.</div> : <>
        <div style={styles.stats}>
          {[['Total Orders', reportOrders.length], ['Revenue', `₹${totalRevenue.toLocaleString('en-IN')}`], ['Customers', customers], ['Completed', completed]].map(([label, value]) => <div style={styles.stat} key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>
        <section style={styles.tableCard}>
          <h2 style={styles.tableTitle}>Order Report</h2>
          {rows.length ? <><div style={{overflowX:'auto'}}><table style={styles.table}><thead><tr>{['Order ID','Customer','Product','Amount','Status'].map((h)=><th style={styles.th} key={h}>{h}</th>)}</tr></thead><tbody>{paginatedRows.map((row, index)=><tr key={`${row.id}-${index}`}><td style={styles.td}>{row.id}</td><td style={styles.td}>{row.customer}</td><td style={styles.td}>{row.product}</td><td style={styles.td}>₹{row.amount.toLocaleString('en-IN')}</td><td style={styles.td}><span style={styles.status}>{row.status}</span></td></tr>)}</tbody></table></div><AdminPagination page={safeReportPage} pageSize={pageSize} totalItems={rows.length} onPageChange={setCurrentPage} label="orders" /></> : <div style={styles.empty}>No report data is available for this date range.</div>}
        </section>
      </>}
    </main>
  </div>;
};

const styles = {
  page:{display:'flex',height:'100vh',overflow:'hidden',background:'#f4f4f5',color:'#18181b'}, sidebar:{width:280,height:'100vh',flexShrink:0,position:'sticky',top:0,overflowY:'auto',background:'#fff',borderRight:'1px solid #e5e7eb',padding:25,display:'flex',flexDirection:'column',boxSizing:'border-box'},
  brandRow: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "35px" },brandButton: { border: 0, background: "transparent", display: "flex", alignItems: "center", gap: "12px", padding: 0, cursor: "pointer", minWidth: 0 },iconButton: {  width: "28px", height: "36px", flexShrink: 0, border: 0, background: "transparent", cursor: "pointer",  placeItems: "center", padding: 0, color: "#111", fontSize: "20px" , display: "none" },logo: { width: 32, height: 32,objectFit:'contain',flexShrink:0},brand: { fontSize: "22px", fontWeight: 800, fontFamily: "Georgia, 'Times New Roman', serif", lineHeight: 1, whiteSpace: "nowrap" },
  menu:{display:'flex',flexDirection:'column',gap:12},menuButton:{border:0,background:'#f9fafb',padding:14,borderRadius:14,display:'flex',alignItems:'center',gap:14,fontSize:16,cursor:'pointer',color:'#111'},activeMenu:{border:0,background:'#fff7ed',color:'#f59e0b',padding:14,borderRadius:14,display:'flex',alignItems:'center',gap:14,fontSize:16,fontWeight:700,cursor:'pointer'},logout:{width:'100%',marginTop:40,border:0,borderRadius:14,padding:16,background:'#fff1f0',color:'#ef4444',fontSize:16,fontWeight:500,cursor:'pointer',textAlign:'left'},
  main:{flex:1,height:'100vh',padding:34,minWidth:0,overflowY:'auto',boxSizing:'border-box'},eyebrow:{margin:0,color:'#b45309',fontSize:12,fontWeight:800},title:{fontSize:36,margin:'6px 0 24px'},controls:{background:'#fff',padding:22,borderRadius:10,display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))',gap:16,alignItems:'end',boxShadow:'0 8px 24px rgba(0,0,0,.05)'},field:{display:'flex',flexDirection:'column',gap:8,fontSize:13,fontWeight:700,color:'#52525b'},input:{height:44,border:'1px solid #d4d4d8',borderRadius:8,padding:'0 12px',background:'#fff'},exportGroup:{display:'flex',gap:10,flexWrap:'wrap'},csvButton:{height:44,border:'1px solid #d4d4d8',borderRadius:8,padding:'0 18px',background:'#fff',fontWeight:800,display:'flex',alignItems:'center',gap:8,cursor:'pointer'},
  notice:{marginTop:22,padding:18,borderRadius:8,background:'#fff7ed',border:'1px solid #fed7aa',color:'#9a5500',fontWeight:700},stats:{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))',gap:16,marginTop:22},stat:{background:'#fff',borderRadius:10,padding:20,display:'flex',flexDirection:'column',gap:8,boxShadow:'0 6px 18px rgba(0,0,0,.04)'},tableCard:{background:'#fff',borderRadius:10,padding:22,marginTop:18},tableTitle:{margin:'0 0 18px'},table:{width:'100%',minWidth:720,borderCollapse:'collapse'},th:{textAlign:'left',padding:13,background:'#faf7f2',color:'#78583f'},td:{padding:14,borderBottom:'1px solid #eee'},status:{padding:'6px 10px',borderRadius:999,background:'#fff7ed',color:'#b45309',fontWeight:700},empty:{padding:50,textAlign:'center',color:'#71717a'}
};

export default AdminReports;
