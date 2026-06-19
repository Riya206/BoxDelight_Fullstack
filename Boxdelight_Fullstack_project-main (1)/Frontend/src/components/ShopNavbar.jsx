import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaUser,
  FaHeart
} from "react-icons/fa";

import logo from "../assets/logo.png";

const ShopNavbar = () => {

  const navigate = useNavigate();

  const [search, setSearch] = React.useState("");

  const handleSearch = (e) => {

    if (e.key === "Enter") {

      const value = search.trim();

      navigate(
        value
          ? `/products?search=${encodeURIComponent(value)}`
          : "/products"
      );

    }

    
  };

  return (

    <>
    <div style={styles.navbar}>

      {/* LEFT */}

      <div style={styles.left}>

        <button
          type="button"
          style={styles.brandButton}
          onClick={() => navigate("/")}
        >
          <img
            src={logo}
            alt="logo"
            style={styles.logoImg}
          />

          <h2 style={styles.logo}>
            BoxDelight
          </h2>
        </button>

      </div>

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search your Box"
        style={styles.search}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleSearch}
      />

      {/* RIGHT */}

      <div style={styles.right}>

        {/* WISHLIST */}

        <FaHeart
          style={styles.heartIcon}
          onClick={() => navigate("/wishlist")}
        />

        {/* PROFILE */}

        <FaUser
          style={styles.icon}
          onClick={() => {
            const user = JSON.parse(localStorage.getItem("user") || "null");
            navigate(user ? "/userprofile" : "/signin");
          }}
        />

        {/* CART */}

      <FaShoppingCart
  style={{
    fontSize: "24px",
    cursor: "pointer",
    color: "black"
  }}
  onClick={() => navigate("/cart")}

/>
</div>
      </div>
      <div style={styles.navbarSpacer} />
      </>

   
  );

};

export default ShopNavbar;

const styles = {

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "#fff",
    borderBottom: "1px solid #e5e7eb",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
    boxSizing: "border-box"
  },

  navbarSpacer: {
    height: "89px"
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "16px"
  },

  backBtn: {
    display: "none",
    border: "none",
    background: "transparent",
    width: "28px",
    height: "36px",
    cursor: "pointer",
    fontSize: "18px",
    display: "grid",
    placeItems: "center",
    padding: 0,
    color: "#111"
  },

  brandButton: {
    border: "none",
    background: "transparent",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: 0,
    cursor: "pointer"
  },

  logoImg: {
    width: "32px",
    height: "32px",
    objectFit: "contain"
  },

  logo: {
    fontSize: "22px",
    fontWeight: "800",
    fontFamily: "Georgia, 'Times New Roman', serif",
    margin: 0,
    lineHeight: 1
  },

  search: {
    width: "520px",
    padding: "14px 22px",
    borderRadius: "40px",
    border: "1px solid #ddd",
    fontSize: "16px",
    outline: "none"
  },

  right: {
    display: "flex",
    gap: "24px",
    alignItems: "center"
  },

  icon: {
    fontSize: "24px",
    cursor: "pointer"
  },

  heartIcon: {
    fontSize: "24px",
    cursor: "pointer",
    color: "#d89b38"
  }

};
