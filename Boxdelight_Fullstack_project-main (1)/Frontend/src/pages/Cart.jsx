import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMinus, FaPlus, FaShoppingCart, FaTrash } from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";
import { resolveProductImage } from "../utils/productImage";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const saveCart = (items) => {
    setCart(items);
    localStorage.setItem("cart", JSON.stringify(items));
  };

  const removeItem = (index) => {
    saveCart(cart.filter((_, itemIndex) => itemIndex !== index));
  };

  const updateQty = (index, type) => {
    const updated = cart.map((item, itemIndex) => {
      if (itemIndex !== index) return item;

      const currentQty = Number(item.quantity) || 1;

      return {
        ...item,
        quantity:
          type === "inc"
            ? currentQty + 1
            : Math.max(1, currentQty - 1)
      };
    });

    saveCart(updated);
  };

  const getItemTotal = (item) =>
    (Number(item.price) || 0) * (Number(item.quantity) || 1);

  const total = cart.reduce(
    (sum, item) => sum + getItemTotal(item),
    0
  );

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <div style={styles.accountLayout}>
        <AccountDashboard />

        <main style={styles.content}>
          <h1 style={styles.title}>Your Cart</h1>
          <p style={styles.subtitle}>
            Review your selected boxes before checkout.
          </p>

          {cart.length === 0 ? (
            <div style={styles.empty}>
              <FaShoppingCart style={styles.emptyIcon} />
              <div>
                <h2 style={styles.emptyTitle}>No items in cart</h2>
                <p style={styles.emptyText}>
                  Boxes you add for checkout will appear here.
                </p>
              </div>
              <button
                style={styles.shopBtn}
                onClick={() => navigate("/products")}
              >
                Browse Boxes
              </button>
            </div>
          ) : (
            <>
              <div style={styles.cartList}>
                {cart.map((item, index) => (
                  <article key={`${item.name}-${index}`} style={styles.card}>
                    <img
                      src={resolveProductImage(item.image)}
                      alt={item.name}
                      style={styles.productImage}
                    />

                    <div style={styles.details}>
                      <h2 style={styles.productName}>{item.name}</h2>

                      {item.customizedItems?.length > 0 && (
                        <div style={styles.customList}>
                          <p style={styles.customTitle}>
                            Customized Products
                          </p>

                          {item.customizedItems.map((prod, itemIndex) => (
                            <p key={itemIndex} style={styles.customItem}>
                              <strong>{prod.title}</strong>: {prod.selected}
                            </p>
                          ))}
                        </div>
                      )}

                      <span style={styles.stock}>In Stock</span>
                    </div>

                    <div style={styles.quantityPanel}>
                      <p style={styles.panelLabel}>Quantity</p>

                      <div style={styles.qtyBox}>
                        <button
                          style={styles.qtyBtn}
                          onClick={() => updateQty(index, "dec")}
                        >
                          <FaMinus />
                        </button>
                        <span style={styles.qtyText}>
                          {Number(item.quantity) || 1}
                        </span>
                        <button
                          style={styles.qtyBtn}
                          onClick={() => updateQty(index, "inc")}
                        >
                          <FaPlus />
                        </button>
                      </div>

                      <button
                        style={styles.removeBtn}
                        onClick={() => removeItem(index)}
                      >
                        <FaTrash />
                        Remove
                      </button>
                    </div>

                    <div style={styles.pricePanel}>
                      <p style={styles.panelLabel}>Item Price</p>
                      <h3 style={styles.price}>
                        {"\u20B9"}{item.price}
                      </h3>
                      <p style={styles.totalLine}>
                        Total: {"\u20B9"}{getItemTotal(item)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div style={styles.checkoutBox}>
                <div>
                  <p style={styles.checkoutLabel}>Grand Total</p>
                  <h2 style={styles.grandTotal}>{"\u20B9"}{total}</h2>
                </div>

                <button
                  style={styles.checkoutBtn}
                  onClick={() =>
                    navigate("/checkout", {
                      state: {
                        cartItems: cart
                      }
                    })
                  }
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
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
    color: "#666",
    fontSize: "16px",
    marginBottom: "35px"
  },

  empty: {
    background: "#fff",
    borderRadius: "24px",
    padding: "30px",
    minHeight: "92px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "flex",
    alignItems: "center",
    gap: "18px"
  },

  emptyIcon: {
    fontSize: "30px",
    color: "#f59e0b"
  },

  emptyTitle: {
    margin: "0 0 6px",
    fontSize: "22px"
  },

  emptyText: {
    margin: 0,
    color: "#666"
  },

  shopBtn: {
    marginLeft: "auto",
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "12px 22px",
    fontWeight: "700",
    cursor: "pointer"
  },

  cartList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  card: {
    background: "#fff",
    borderRadius: "24px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "grid",
    gridTemplateColumns: "180px 1fr 190px 170px",
    gap: "24px",
    alignItems: "center"
  },

  productImage: {
    width: "180px",
    height: "150px",
    objectFit: "contain",
    borderRadius: "16px",
    background: "#fafafa"
  },

  details: {
    minWidth: 0
  },

  productName: {
    fontSize: "26px",
    margin: "0 0 12px"
  },

  customList: {
    marginBottom: "14px"
  },

  customTitle: {
    margin: "0 0 8px",
    fontWeight: "700"
  },

  customItem: {
    margin: "4px 0",
    color: "#555"
  },

  stock: {
    display: "inline-flex",
    color: "#16a34a",
    background: "#dcfce7",
    borderRadius: "999px",
    padding: "6px 12px",
    fontWeight: "700",
    fontSize: "14px"
  },

  quantityPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  pricePanel: {
    textAlign: "right"
  },

  panelLabel: {
    margin: 0,
    color: "#777",
    fontSize: "14px",
    fontWeight: "700"
  },

  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  qtyBtn: {
    width: "34px",
    height: "34px",
    border: "1px solid #ddd",
    background: "#fff",
    borderRadius: "9px",
    cursor: "pointer",
    display: "grid",
    placeItems: "center",
    color: "#444"
  },

  qtyText: {
    minWidth: "26px",
    textAlign: "center",
    fontWeight: "800"
  },

  removeBtn: {
    width: "120px",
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
  },

  price: {
    fontSize: "26px",
    margin: "8px 0"
  },

  totalLine: {
    margin: 0,
    color: "#666",
    fontWeight: "700"
  },

  checkoutBox: {
    marginTop: "24px",
    background: "#fff",
    borderRadius: "24px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  checkoutLabel: {
    margin: "0 0 6px",
    color: "#777",
    fontWeight: "700"
  },

  grandTotal: {
    margin: 0,
    fontSize: "30px"
  },

  checkoutBtn: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "14px 26px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "800",
    fontSize: "16px"
  }
};

export default Cart;
