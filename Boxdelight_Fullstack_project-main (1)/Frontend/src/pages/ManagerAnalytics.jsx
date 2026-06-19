import React from "react";
import {
  FaHome,
  FaBoxOpen,
  FaShoppingBag,
  FaChartBar,
  FaCog
} from "react-icons/fa";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";
import box1 from "../assets/box1.png";
import box2 from "../assets/box2.png";
import box4 from "../assets/box4.png";
import box5 from "../assets/box5.png";
import box6 from "../assets/box6.png";
import box7 from "../assets/box7.png";
import box8 from "../assets/box8.png";
import box9 from "../assets/box9.png";
import box11 from "../assets/box11.png";
import box12 from "../assets/box12.png";
import box13 from "../assets/box13.png";
import box14 from "../assets/box14.png";
import box15 from "../assets/box15.png";
import box16 from "../assets/box16.png";
import box17 from "../assets/box17.png";
import box18 from "../assets/box18.png";
import box19 from "../assets/box19.png";
import box20 from "../assets/box20.png";
import box21 from "../assets/box21.png";
import box22 from "../assets/box22.png";
import box23 from "../assets/box23.png";
import box24 from "../assets/box24.png";
import box25 from "../assets/box25.png";
import box26 from "../assets/box26.png";
import box27 from "../assets/box27.png";
const ManagerAnalytics = () => {

  const navigate = useNavigate();
const exportPDF = (type) => {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("BoxDelight Analytics Report", 20, 20);

  doc.setFontSize(16);

  doc.text(`Report Type: ${type}`, 20, 40);

  doc.text("Pending Orders: 245", 20, 60);

  doc.text("Low Stock Products: 15", 20, 80);

  doc.text("Total Reviews: 52,389", 20, 100);

  doc.text("Sales Growth: +15.4%", 20, 120);

  doc.text("Generated from Manager Dashboard", 20, 150);

  doc.save(`${type}-analytics-report.pdf`);

};
  const products = [
   { name: "Glow Essential Box", price: 499, category: "beauty", image: box1 },
  { name: "Brightening & Glow", price: 599, category: "beauty", image: box2 },
  { name: "Scalp Detox Box", price: 549, category: "hair", image: box4 },
  { name: "Anti Aging Repair Box", price: 597, category: "beauty", image: box5 },
  { name: "Acne Control Box", price: 399, category: "beauty", image: box6 },
  { name: "Wellness Treat Box", price: 399, category: "relaxation", image: box7 },
  { name: "Spa Retreat Box", price: 399, category: "beauty", image: box8 },
  { name: "Makeover Box", price: 399, category: "beauty", image: box9 },
  { name: "Haircare Control Box", price: 499, category: "hair", image: box11 },
  { name: "Hair Growth Boost Box", price: 588, category: "hair", image: box13 },
  { name: "Luxury Hair Spa Box", price: 399, category: "hair", image: box14 },
  { name: "Aromatheraphy Beauty Box", price: 399, category: "relaxation", image: box15 },
  { name: "Self Love Glow Box", price: 399, category: "relaxation", image: box16 },
  { name: "Night Care Ritual Box", price: 399, category: "relaxation", image: box17 },
  { name: "Premium Pamper Box", price: 399, category: "relaxation", image: box18 },
  { name: "Teen Skincare Starter Box", price: 399, category: "teen", image: box19 },
  { name: "Acne Care Teen Box", price: 399, category: "teen", image: box20 },
  { name: "Fresh Glow Box", price: 399, category: "teen", image: box21 },
  { name: "Oil Control Kit", price: 399, category: "teen", image: box22 },
  { name: "Teen Pamper Box", price: 399, category: "teen", image: box23 },
  { name: "Classic Manicure Box", price: 399, category: "nail", image: box24 },
  { name: "Spa Pedicure Box", price: 399, category: "nail", image: box25 },
  { name: "Gel Polish Box", price: 399, category: "nail", image: box26 },
  { name: "Nail Repair Box", price: 399, category: "nail", image: box27 },


  ];

  return (

    <div style={styles.page}>

      {/* SIDEBAR */}

      <div style={styles.sidebar}>

        <div style={styles.topSection}>

          <button
            style={styles.backBtn}
            onClick={() => navigate(-1)}
          >
            ←
          </button>

          <div style={styles.logoBox}>

            <img
              src={logo}
              alt="logo"
              style={styles.logoImage}
            />

            <div>

              <h2 style={styles.logo}>
                BoxDelight
              </h2>

              

            </div>

          </div>

        </div>

        {/* MENU */}

        <div style={styles.menu}>

          <button
             style={styles.menuBtn}
             onClick={() => navigate("/manager")}
           >
             <FaHome />
             Profile
           </button>
         
           <button
             style={styles.menuBtn}
             onClick={() => navigate("/manager-orders")}
           >
             <FaBoxOpen />
             Orders
           </button>
         
           <button
             style={styles.menuBtn}
             onClick={() => navigate("/manager-products")}
           >
             <FaShoppingBag />
             Products
           </button>
         
         
           <button
             style={styles.menuBtn}
             onClick={() => navigate("/manager-analytics")}
           >
             <FaChartBar />
             Analytics
           </button>
         
          
         
           
         
           <button
             style={styles.menuBtn}
             onClick={() => navigate("/manager-settings")}
           >
             <FaCog />
             Settings
           </button>
        </div>

        <button
          style={styles.logoutBtn}
          onClick={() => navigate("/signin")}
        >
          Log Out
        </button>

      </div>

      {/* MAIN */}

      <div style={styles.main}>

        <h1 style={styles.heading}>
          Analytics
        </h1>
<div style={styles.exportButtons}>

  <button
    style={styles.exportBtn}
    onClick={() => exportPDF("Weekly")}
  >
    Export Weekly Report
  </button>

  <button
    style={styles.exportBtn}
    onClick={() => exportPDF("Monthly")}
  >
    Export Monthly Report
  </button>

</div>
        {/* STATS */}

        <div style={styles.statsGrid}>

          <div style={styles.statCard}>
            <h3>Pending Orders</h3>
            <h1>245</h1>
            <p style={styles.redText}>
              +15.4%
            </p>
          </div>

          <div style={styles.statCard}>
            <h3>Low Stock Products</h3>
            <h1>15</h1>
            <p style={styles.orangeText}>
              +12.3%
            </p>
          </div>

          <div style={styles.statCard}>
            <h3>Total Reviews</h3>
            <h1>52,389</h1>
            <p style={styles.greenText}>
              +8.5%
            </p>
          </div>

        </div>

        {/* ANALYTICS */}

        <div style={styles.analyticsCard}>

          <div style={styles.analyticsHeader}>

            <h2>Sales Analytics</h2>

            <span>Last 7 Days</span>

          </div>

          <div style={styles.chartContainer}>

            <svg width="100%" height="220">

              <polyline
                fill="none"
                stroke="#f59e0b"
                strokeWidth="4"
                points="
                  0,180
                  80,160
                  150,90
                  230,120
                  320,80
                  400,100
                  500,40
                  620,10
                "
              />

            </svg>

          </div>

        </div>

        {/* PRODUCTS */}

        <div style={styles.productGrid}>

          <div style={styles.productCard}>

            <h2>Top Categories</h2>

            {products.slice(0, 4).map((item, index) => (

              <div
                key={index}
                style={styles.productItem}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  style={styles.productImage}
                />

                <div>

                  <h3 style={styles.productName}>
                    {item.name}
                  </h3>

                  <p style={styles.productPrice}>
                    {item.price}
                  </p>

                </div>

              </div>

            ))}

          </div>

          <div style={styles.productCard}>

            <h2>Top Products</h2>

            {products.map((item, index) => (

              <div
                key={index}
                style={styles.productItem}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  style={styles.productImage}
                />

                <div>

                  <h3 style={styles.productName}>
                    {item.name}
                  </h3>

                  <p style={styles.productPrice}>
                    {item.price}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );
};

const styles = {

  page: {
    display: "flex",
    height: "100vh",
    overflow: "hidden",
    background: "#f5f5f5"
  },

 sidebar: {
    width: "250px",
    height: "100vh",
    flexShrink: 0,
    overflowY: "auto",
  background: "white",
  padding: "20px",
  borderRight: "1px solid #eee",
  display: "flex",
  flexDirection: "column",
    gap: "25px",
    boxSizing: "border-box"
},

  topSection: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "30px"
  },

  backBtn: {
    width: "42px",
    height: "42px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    background: "#f8f9fa",
    cursor: "pointer",
    fontSize: "18px"
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  logoImage: {
    width: "42px",
    height: "42px",
    objectFit: "contain"
  },

  logo: {
    margin: 0,
    fontSize: "26px"
  },

  dashboardText: {
    margin: 0,
    color: "#f59e0b",
    fontSize: "14px"
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    flex: 1
  },

  menuBtn: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px",
    border: "none",
    background: "white",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px"
  },

  logoutBtn: {
    width: "100%",
    marginTop: "auto",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "#fff1f2",
    color: "#ef4444",
    fontSize: "16px",
    cursor: "pointer"
  },

  main: {
    flex: 1,
    height: "100vh",
    overflowY: "auto",
    padding: "35px",
    boxSizing: "border-box"
  },

  heading: {
    fontSize: "42px",
    color: "#18181b"
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "20px",
    marginTop: "30px"
  },

  statCard: {
    background: "white",
    padding: "25px",
    borderRadius: "20px"
  },

  redText: {
    color: "red"
  },

  orangeText: {
    color: "orange"
  },

  greenText: {
    color: "green"
  },

  analyticsCard: {
    background: "white",
    marginTop: "25px",
    padding: "25px",
    borderRadius: "20px"
  },

  analyticsHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px"
  },

  chartContainer: {
    width: "100%",
    overflow: "hidden"
  },

  productGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "25px"
  },

  productCard: {
    background: "white",
    padding: "20px",
    borderRadius: "20px"
  },

  productItem: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginTop: "18px",
    background: "#faf7f3",
    padding: "12px",
    borderRadius: "14px"
  },

  productImage: {
    width: "70px",
    height: "70px",
    borderRadius: "12px",
    objectFit: "cover"
  },

  productName: {
    margin: 0
  },

  productPrice: {
    color: "#f59e0b",
    fontWeight: "600"
  },
  exportButtons: {
  display: "flex",
  gap: "16px",
  marginTop: "20px",
  marginBottom: "20px"
},

exportBtn: {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "14px 22px",
  borderRadius: "12px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer"
}

};

export default ManagerAnalytics;
