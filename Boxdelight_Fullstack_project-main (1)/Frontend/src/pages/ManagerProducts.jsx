import React, { useEffect, useState } from "react";

import {
  FaHome,
  FaBoxOpen,
  FaShoppingBag,
  FaChartBar,
  FaCog,
  FaSearch
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 8;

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

const ManagerProducts = () => {

  const navigate = useNavigate();
const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const products = [

    {
      name: "Glow Essential Box",
      price: 499,
      category: "Beauty",
      image: box1
    },

    {
      name: "Brightening & Glow",
      price: 599,
      category: "Beauty",
      image: box2
    },

    {
      name: "Scalp Detox Box",
      price: 549,
      category: "Hair",
      image: box4
    },

    {
      name: "Anti Aging Repair Box",
      price: 597,
      category: "Beauty",
      image: box5
    },

    {
      name: "Acne Control Box",
      price: 399,
      category: "Beauty",
      image: box6
    },

    {
      name: "Wellness Treat Box",
      price: 399,
      category: "Relaxation",
      image: box7
    },

    {
      name: "Spa Retreat Box",
      price: 399,
      category: "Beauty",
      image: box8
    },

    {
      name: "Makeover Box",
      price: 399,
      category: "Beauty",
      image: box9
    },

    {
      name: "Haircare Control Box",
      price: 499,
      category: "Hair",
      image: box11
    },

    {
      name: "Hair Growth Boost Box",
      price: 588,
      category: "Hair",
      image: box13
    },

    {
      name: "Luxury Hair Spa Box",
      price: 399,
      category: "Hair",
      image: box14
    },

    {
      name: "Aromatheraphy Beauty Box",
      price: 399,
      category: "Relaxation",
      image: box15
    },

    {
      name: "Self Love Glow Box",
      price: 399,
      category: "Relaxation",
      image: box16
    },

    {
      name: "Night Care Ritual Box",
      price: 399,
      category: "Relaxation",
      image: box17
    },

    {
      name: "Premium Pamper Box",
      price: 399,
      category: "Relaxation",
      image: box18
    },

    {
      name: "Teen Skincare Starter Box",
      price: 399,
      category: "Teen",
      image: box19
    },

    {
      name: "Acne Care Teen Box",
      price: 399,
      category: "Teen",
      image: box20
    },

    {
      name: "Fresh Glow Box",
      price: 399,
      category: "Teen",
      image: box21
    },

    {
      name: "Oil Control Kit",
      price: 399,
      category: "Teen",
      image: box22
    },

    {
      name: "Teen Pamper Box",
      price: 399,
      category: "Teen",
      image: box23
    },

    {
      name: "Classic Manicure Box",
      price: 399,
      category: "Nail",
      image: box24
    },

    {
      name: "Spa Pedicure Box",
      price: 399,
      category: "Nail",
      image: box25
    },

    {
      name: "Gel Polish Box",
      price: 399,
      category: "Nail",
      image: box26
    },

    {
      name: "Nail Repair Box",
      price: 399,
      category: "Nail",
      image: box27
    }

  ];
  const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(search.toLowerCase()) ||
  product.category.toLowerCase().includes(search.toLowerCase())
);
  useEffect(() => setCurrentPage(1), [search]);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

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

          <button
            style={styles.logoutBtn}
            onClick={() => navigate("/signin")}
          >
            Log Out
          </button>

        </div>

      </div>

      {/* MAIN */}

      <div style={styles.main}>

        <h1 style={styles.title}>
          Products
        </h1>

        {/* SEARCH */}

        <div style={styles.searchBox}>

          <FaSearch />

        <input
  type="text"
  placeholder="Search products..."
  style={styles.searchInput}
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

        </div>

        {/* TABLE */}

        <div style={styles.tableCard}>

          <table style={styles.table}>

            <thead>

              <tr>

                <th style={styles.th}>
                  Product Name
                </th>

                <th style={styles.th}>
                  Category
                </th>

                <th style={styles.th}>
                  Price
                </th>

                <th style={styles.th}>
                  Stock
                </th>

                <th style={styles.th}>
                  Status
                </th>

                <th style={styles.th}>
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

             {paginatedProducts.map((product, index) => (

                <tr
                  key={index}
                  style={styles.tableRow}
                >

                  {/* PRODUCT */}

                  <td style={styles.productCell}>

                    <div style={styles.productInfo}>

                      <img
                        src={product.image}
                        alt={product.name}
                        style={styles.productImg}
                      />

                      <div>

                        <div style={styles.productName}>
                          {product.name}
                        </div>

                        <div style={styles.categoryText}>
                          {product.category}
                        </div>

                      </div>

                    </div>

                  </td>

                  {/* CATEGORY */}

                  <td style={styles.centerTd}>
                    {product.category}
                  </td>

                  {/* PRICE */}

                  <td style={styles.centerTd}>
                    ₹{product.price}
                  </td>

                  {/* STOCK */}

                  <td style={styles.centerTd}>
                    In Stock
                  </td>

                  {/* STATUS */}

                  <td style={styles.centerTd}>

                    <span style={styles.activeStatus}>
                      Active
                    </span>

                  </td>

                  {/* ACTION */}

                  <td style={styles.centerTd}>

                    <button
                      style={styles.actionBtn}
                      onClick={() =>
                        navigate("/product-details", {
                          state: { product }
                        })
                      }
                    >
                      View
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>
          <Pagination
            currentPage={currentPage}
            totalItems={filteredProducts.length}
            pageSize={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />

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
    background: "#f5f5f5",
    fontFamily: "sans-serif"
  },

  sidebar: {
    width: "250px",
    height: "100vh",
    flexShrink: 0,
    overflowY: "auto",
    background: "white",
    padding: "25px",
    borderRight: "1px solid #e5e7eb",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column"
  },

  topSection: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "35px"
  },

  backBtn: {
    width: "42px",
    height: "42px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    background: "#f8f9fa",
    cursor: "pointer",
    fontSize: "20px"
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
    fontSize: "24px",
    fontWeight: "700",
    margin: 0
  },

  dashboardText: {
    margin: 0,
    fontSize: "14px",
    color: "#b17a38",
    fontWeight: "500"
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    flex: 1
  },

  menuBtn: {
    background: "white",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    color: "#111827",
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
    fontWeight: "500",
    cursor: "pointer",
    boxShadow: "none"
  },

  main: {
    flex: 1,
    height: "100vh",
    overflowY: "auto",
    padding: "30px",
    boxSizing: "border-box"
  },

  title: {
    fontSize: "38px",
    marginBottom: "30px",
    color: "#18181b"
  },

  searchBox: {
    background: "white",
    borderRadius: "12px",
    padding: "14px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "25px"
  },

  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "15px"
  },

  tableCard: {
    background: "white",
    borderRadius: "20px",
    padding: "25px"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  },

  th: {
    textAlign: "left",
    padding: "16px",
    background: "#faf7f3",
    color: "#7a5a43",
    borderBottom: "1px solid #eee"
  },

  tableRow: {
    borderBottom: "1px solid #eee"
  },

  productCell: {
    padding: "18px 16px",
    minWidth: "340px"
  },

  centerTd: {
    textAlign: "center",
    padding: "18px 12px",
    color: "#444",
    fontWeight: "500"
  },

  productInfo: {
    display: "flex",
    alignItems: "center",
    gap: "14px"
  },

  productImg: {
    width: "55px",
    height: "55px",
    borderRadius: "12px",
    objectFit: "cover"
  },

  productName: {
    fontWeight: "700",
    fontSize: "17px",
    color: "#333"
  },

  categoryText: {
    color: "#888",
    fontSize: "14px",
    marginTop: "4px"
  },

  activeStatus: {
    background: "#dce8c4",
    color: "#6c7b39",
    padding: "7px 14px",
    borderRadius: "14px",
    fontSize: "14px",
    fontWeight: "600"
  },

  actionBtn: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "12px",
    background: "#f59e0b",
    color: "white",
    cursor: "pointer",
    fontWeight: "600"
  }

};

export default ManagerProducts;
