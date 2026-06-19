import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaShoppingCart, FaTrash } from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";
import { resolveProductImage } from "../utils/productImage";

const Wishlist = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const wishlistKey = `wishlist:${user?.email || "guest"}`;
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const loadWishlist = async () => {
      const userWishlist =
        JSON.parse(localStorage.getItem(wishlistKey)) || [];
      const oldWishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

      let savedItems = userWishlist.length ? userWishlist : oldWishlist;

      if (user?.email) {
        try {
          const response = await axios.get("http://localhost:8080/wishlist", {
            params: { email: user.email }
          });
          savedItems = response.data?.length ? response.data : savedItems;
        } catch (error) {
          console.log(error);
        }
      }

      setWishlist(savedItems);

      if (!userWishlist.length && oldWishlist.length) {
        localStorage.setItem(wishlistKey, JSON.stringify(oldWishlist));
      }
    };

    loadWishlist();
  }, [wishlistKey, user?.email]);

  const saveWishlist = (items) => {
    setWishlist(items);
    localStorage.setItem(wishlistKey, JSON.stringify(items));
    localStorage.setItem("wishlist", JSON.stringify(items));
  };

  const removeItem = async (name) => {
    const itemToRemove = wishlist.find((item) => item.name === name);
    saveWishlist(wishlist.filter((item) => item.name !== name));

    if (itemToRemove?.id) {
      try {
        await axios.delete(`http://localhost:8080/wishlist/${itemToRemove.id}`);
      } catch (error) {
        console.log(error);
      }
    }
  };

  const moveToCart = async (item) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartItem = {
      customerEmail: user?.email || "guest",
      productId: item.productId || item.id || "",
      name: item.name,
      price: item.price,
      image: item.image,
      plan: item.plan || "regular",
      quantity: 1
    };

    cart.push(cartItem);

    localStorage.setItem("cart", JSON.stringify(cart));

    if (user?.email) {
      try {
        await axios.post("http://localhost:8080/cart", cartItem);
      } catch (error) {
        console.log(error);
      }
    }

    alert("Moved to cart");
  };

  const viewBox = async (item) => {
    let productToOpen = item;

    try {
      if (!item.items?.length || !item.options?.length) {
        const response = await axios.get("http://localhost:8080/products");
        const products = response.data || [];
        const fullProduct = products.find(
          (product) =>
            (product.name || "").toLowerCase() ===
            (item.name || "").toLowerCase()
        );

        if (fullProduct) {
          productToOpen = {
            ...fullProduct,
            plan: item.plan || "regular",
            customizedItems: item.customizedItems || []
          };
        }
      }
    } catch (error) {
      console.log(error);
    }

    navigate(
      productToOpen.id ? `/product/${productToOpen.id}` : "/product-details",
      {
        state: {
          product: productToOpen
        }
      }
    );
  };

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <div style={styles.accountLayout}>
        <AccountDashboard />

        <main style={styles.content}>
          <h1 style={styles.title}>Your Wishlist</h1>
          <p style={styles.subtitle}>
            Saved boxes from your account will appear here.
          </p>

          {wishlist.length === 0 ? (
            <div style={styles.empty}>
              No items in wishlist.
            </div>
          ) : (
            <div style={styles.grid}>
              {wishlist.map((item) => (
                <article key={item.name} style={styles.card}>
                  <img
                    src={resolveProductImage(item.image)}
                    alt={item.name}
                    style={styles.image}
                  />

                  <h2 style={styles.productName}>{item.name}</h2>
                  <p style={styles.price}>{"\u20B9"}{item.price}</p>

                  <button
                    style={styles.viewBtn}
                    onClick={() => viewBox(item)}
                  >
                    View Box
                  </button>

                  <div style={styles.actionRow}>
                    <button
                      style={styles.actionBtn}
                      onClick={() => moveToCart(item)}
                    >
                      <FaShoppingCart />
                      Add
                    </button>

                    <button
                      style={styles.removeBtn}
                      onClick={() => removeItem(item.name)}
                    >
                      <FaTrash />
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>

      <UserFooter />
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f5"
  },

  accountLayout: {
    display: "flex",
    gap: "30px",
    padding: "40px",
    alignItems: "flex-start"
  },

  content: {
    flex: 1
  },

  title: {
    fontSize: "46px",
    marginBottom: "10px"
  },

  subtitle: {
    marginBottom: "35px",
    color: "#666",
    fontSize: "16px"
  },

  empty: {
    background: "#fff",
    borderRadius: "24px",
    padding: "34px",
    color: "#666",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "24px"
  },

  card: {
    background: "#fff",
    borderRadius: "20px",
    padding: "28px 22px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    textAlign: "center",
    minHeight: "380px"
  },

  image: {
    width: "180px",
    height: "180px",
    objectFit: "contain",
    borderRadius: "14px",
    margin: "0 auto 18px",
    display: "block"
  },

  productName: {
    fontSize: "22px",
    minHeight: "54px",
    margin: "0 0 10px"
  },

  price: {
    fontWeight: "800",
    marginBottom: "14px"
  },

  viewBtn: {
    width: "100%",
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "11px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    marginBottom: "10px"
  },

  actionRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px"
  },

  actionBtn: {
    background: "#fff7ed",
    color: "#f59e0b",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px"
  },

  removeBtn: {
    background: "#fff1f0",
    color: "#ef4444",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px"
  }
};

export default Wishlist;
