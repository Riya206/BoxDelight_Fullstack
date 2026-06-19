import React, { useState } from "react";
import {
  FaHome,
  FaBoxOpen,
  FaShoppingBag,
  FaUsers,
  FaChartBar,
  FaTags,
  FaFileAlt,
  FaBell,
  FaCog,
  FaSearch,
  FaPlus
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import AdminPagination from "../components/AdminPagination";
import AdminPageActions from "../components/AdminPageActions";
import logo from "../assets/logo.png";
const categories = [
  {
    name: "Beauty & Skincare",
    value: "beauty",
    products: [
      "Glow Essential Box",
      "Brightening & Glow",
      "Anti Aging Repair Box",
      "Acne Control Box",
      "Spa Retreat Box",
      "Makeover Box"
    ],
    status: "Active"
  },

  {
    name: "Hair Care",
    value: "hair",
    products: [
      "Scalp Detox Box",
      "Haircare Control Box",
      "Hair Growth Boost Box",
      "Luxury Hair Spa Box"
    ],
    status: "Active"
  },

  {
    name: "Relaxation & Selfcare",
    value: "relaxation",
    products: [
      "Wellness Treat Box",
      "Aromatheraphy Beauty Box",
      "Self Love Glow Box",
      "Night Care Ritual Box",
      "Premium Pamper Box"
    ],
    status: "Active"
  },

  {
    name: "Teen Care",
    value: "teen",
    products: [
      "Teen Skincare Starter Box",
      "Acne Care Teen Box",
      "Fresh Glow Box",
      "Oil Control Kit",
      "Teen Pamper Box"
    ],
    status: "Inactive"
  },

  {
    name: "Nail & Cuticle Care",
    value: "nail",
    products: [
      "Classic Manicure Box",
      "Spa Pedicure Box",
      "Gel Polish Box",
      "Nail Repair Box"
    ],
    status: "Active"
  }
];

const AdminCategories = () => {
const navigate = useNavigate();
const [currentPage, setCurrentPage] = useState(1);
const pageSize = 4;
const categoryPageCount = Math.max(1, Math.ceil(categories.length / pageSize));
const safeCategoryPage = Math.min(currentPage, categoryPageCount);
const paginatedCategories = categories.slice(
  (safeCategoryPage - 1) * pageSize,
  safeCategoryPage * pageSize
);
  return (

    <div style={styles.page}>

      {/* SIDEBAR */}

      <div style={styles.sidebar}>

        <div style={styles.topSection}>
<div style={styles.logoBox} onClick={() => navigate("/")} role="button" tabIndex={0}>

    <img
      src={logo}
      alt="logo"
      style={styles.logoImage}
    />

    <h2 style={styles.logo}>
      BoxDelight
    </h2>
  

  </div>

</div>

        <div style={styles.menu}>

  <button
    style={styles.menuBtn}
    onClick={() => navigate("/admin")}
  >
    <FaHome />
    Dashboard
  </button>

  <button
    style={styles.menuBtn}
    onClick={() => navigate("/admin-orders")}
  >
    <FaBoxOpen />
    Orders
  </button>

  <button
    style={styles.menuBtn}
    onClick={() => navigate("/admin-products")}
  >
    <FaShoppingBag />
    Products
  </button>

  <button
    style={styles.menuBtn}
    onClick={() => navigate("/admin-customers")}
  >
    <FaUsers />
    Customers
  </button>

  <button
    style={styles.menuBtn}
    onClick={() => navigate("/admin-analytics")}
  >
    <FaChartBar />
    Analytics
  </button>

  <button
    style={styles.activeBtn}
    onClick={() => navigate("/admin-categories")}
  >
    <FaTags />
    Categories
  </button>

  <button
    style={styles.menuBtn}
    onClick={() => navigate("/admin-managers")}
  >
    <FaUsers />
    Managers
  </button>

  <button
    style={styles.menuBtn}
    onClick={() => navigate("/admin-subscription-updates")}
  >
    <FaBell />
    Subscription Updates
  </button>

  <button
    style={styles.menuBtn}
    onClick={() => navigate("/admin-reports")}
  >
    <FaFileAlt />
    Reports
  </button>
</div>
      </div>

      {/* MAIN */}

      <div style={styles.main}>
        <AdminPageActions />

        <h1 style={styles.title}>
          Categories
        </h1>

        {/* STATS */}

        <div style={styles.statsGrid}>

          <div style={styles.statCard}>

            

            <div>

              <h3 style={styles.cardTitle}>
                Total Categories
              </h3>

              <h2 style={styles.statValue}>5</h2>

              <p style={styles.sub}>
                Last 30 Days
              </p>

            </div>

          </div>

          <div style={styles.statCard}>

            

            <div>

              <h3 style={styles.cardTitle}>
                Total Products
              </h3>

              <h2 style={styles.statValue}>26</h2>

              <p style={styles.sub}>
                +10 this month
              </p>

            </div>

          </div>

        </div>

        {/* TABLE */}

        <div style={styles.tableCard}>

          <h2 style={styles.sectionTitle}>
            Categories
          </h2>

          <div style={styles.tableWrap}>
          <table style={styles.table}>

            <thead>

              <tr>

                <th style={styles.th}>
                  Category Name
                </th>

                <th style={styles.th}>
                  Products
                </th>

                <th style={styles.th}>
                  Total Products
                </th>

                <th style={styles.th}>
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {paginatedCategories.map((item, index) => (

                <tr key={index}>

                  <td style={styles.td}>

                    <div style={styles.categoryName}>

                      <div style={styles.iconCircle}>
                        📦
                      </div>

                      <div>

                        <div style={styles.name}>
                          {item.name}
                        </div>

                        <div style={styles.subText}>
                          {item.value}
                        </div>

                      </div>

                    </div>

                  </td>

                  <td style={styles.td}>

                    <div style={styles.productsList}>

                      {item.products.slice(0, 3).map((product, i) => (

                        <div key={i}>
                          • {product}
                        </div>

                      ))}

                    </div>

                  </td>

                  <td style={styles.td}>
                    {item.products.length}
                  </td>

                  <td style={styles.td}>

                    <span
                      style={
                        item.status === "Active"
                          ? styles.activeStatus
                          : styles.inactiveStatus
                      }
                    >
                      {item.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>
          </div>

          <AdminPagination
            page={safeCategoryPage}
            pageSize={pageSize}
            totalItems={categories.length}
            onPageChange={setCurrentPage}
            label="categories"
          />

        </div>

      </div>

    </div>
  );
};

export default AdminCategories;

const styles = {

  page: {
    display: "flex",
    height: "100vh",
    overflow: "hidden",
    background: "#f1f1f1",
    fontFamily: "inherit"
  },

  sidebar: {
    width: "270px",
    height: "100vh",
    flexShrink: 0,
    position: "sticky",
    top: 0,
    boxSizing: "border-box",
    overflowY: "auto",
    background: "white",
    padding: "25px",
    borderRight: "1px solid #eee"
  },

  logo: {
    fontSize: "22px",
    color: "#000",
    marginBottom: "40px",
    fontWeight: "700"
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  activeBtn: {
    background: "#fff7ed",
    border: "none",
    padding: "14px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#f59e0b",
    fontWeight: "700",
    cursor: "pointer"
  },

  menuBtn: {
    background: "#f9fafb",
    border: "none",
    padding: "14px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    color: "#111",
    fontSize: "16px"
  },

  main: {
    flex: 1,
    height: "100vh",
    minWidth: 0,
    overflowY: "auto",
    boxSizing: "border-box",
    padding: "30px"
  },

  title: {
    fontSize: "38px",
    marginBottom: "30px",
    color: "#111"
  },
logoutBtn: {
  width: "100%",
  marginTop: "40px",
  padding: "16px",
  border: "none",
  borderRadius: "14px",
  background: "#fff1f0",
  color: "#ef4444",
  fontSize: "16px",
  fontWeight: "500",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "12px",
  textAlign: "left"
},
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px"
  },

  statCard: {
    background: "white",
    borderRadius: "14px",
    padding: "18px 20px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
    minHeight: "118px",
    fontSize: "28px"
  },

  cardTitle: {
    margin: 0,
    color: "#777",
    fontSize: "15px"
  },
  statValue: {
    margin: "18px 0 16px",
    fontSize: "36px",
    lineHeight: 1
  },

  sub: {
    color: "#999",
    fontSize: "14px",
    margin: 0
  },

  searchRow: {
    display: "flex",
    gap: "15px",
    marginTop: "30px",
    flexWrap: "wrap"
  },

  searchBox: {
    flex: 1,
    background: "white",
    borderRadius: "12px",
    padding: "14px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "15px"
  },

  select: {
    border: "none",
    borderRadius: "12px",
    padding: "14px",
    background: "white"
  },

  addBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  filterRow: {
    display: "flex",
    gap: "10px",
    marginTop: "20px"
  },

  activeFilter: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  },

  filterBtn: {
    background: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  },

  tableCard: {
    background: "white",
    marginTop: "16px",
    borderRadius: "14px",
    padding: "22px"
  },

  sectionTitle: {
    marginBottom: "20px"
  },

  table: {
    width: "100%",
    minWidth: "760px",
    borderCollapse: "collapse"
  },

  tableWrap: {
    width: "100%",
    overflowX: "auto"
  },

  th: {
    textAlign: "left",
    padding: "16px",
    background: "#faf7f3",
    color: "#7a5a43",
    borderBottom: "1px solid #eee"
  },

  td: {
    padding: "18px 16px",
    borderBottom: "1px solid #f1f1f1",
    color: "#444",
    verticalAlign: "top"
  },

  categoryName: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  iconCircle: {
    width: "50px",
    height: "50px",
    borderRadius: "12px",
    background: "#fff7ed",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "22px"
  },

  name: {
    fontWeight: "600"
  },

  subText: {
    color: "#999",
    fontSize: "13px"
  },

  productsList: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "14px"
  },

  activeStatus: {
    background: "#dce8c4",
    color: "#6c7b39",
    padding: "6px 12px",
    borderRadius: "10px"
  },

  inactiveStatus: {
    background: "#e8e1e1",
    color: "#777",
    padding: "6px 12px",
    borderRadius: "10px"
  },
  topSection: {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "35px"
},

backBtn: {
    
    width: 28,
    height: 36,
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "22px",
    
    placeItems: "center",
    padding: 0,
    color: "#111",
    display: "none"
},

logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    minWidth: 0
  },

logoImage: {
    width: "32px",
    height: "32px",
    objectFit: "contain",
    flexShrink: 0
},
logo: {
    fontSize: "22px",
    fontWeight: "800",
    fontFamily: "Georgia, 'Times New Roman', serif",
    lineHeight: 1,
  color: "#000",
  margin: 0
},

};
