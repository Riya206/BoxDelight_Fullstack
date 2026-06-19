import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";

const categories = [
  { name: "Beauty & Skincare", value: "beauty" },
  { name: "Hair Care", value: "hair" },
  { name: "Relaxation & Selfcare", value: "relaxation" },
  { name: "Teen Care", value: "teen" },
  { name: "Nail & Cuticle Care", value: "nail" }
];

const sortOptions = [
  { value: "relevance", label: "Relevance" },
  { value: "low", label: "Price (Low to High)" },
  { value: "high", label: "Price (High to Low)" }
];

const assetImages = import.meta.glob("../assets/*", {
  eager: true,
  query: "?url",
  import: "default"
});

const getProductImage = (image) => {
  if (!image) {
    return "";
  }

  if (
    image.startsWith("data:") ||
    image.startsWith("blob:") ||
    image.startsWith("http://") ||
    image.startsWith("https://")
  ) {
    return image;
  }

  const fileName = image.split(/[\\/]/).pop();
  const match = Object.entries(assetImages).find(([path]) =>
    path.toLowerCase().endsWith(`/${fileName}`.toLowerCase())
  );

  return match?.[1] || "";
};

const getStoredProductStatus = (product) => {
  try {
    const statuses = JSON.parse(localStorage.getItem("boxProductStatuses") || "{}");
    const idKey = String(product?.id || "").toLowerCase();
    const nameKey = String(product?.name || "").toLowerCase();

    return statuses[idKey] || statuses[nameKey] || product?.status || "Active";
  } catch {
    return product?.status || "Active";
  }
};

const isProductUnavailable = (product) => {
  const status = String(getStoredProductStatus(product)).toLowerCase();
  const stock = Number(product?.stock);

  return status === "inactive" || (Number.isFinite(stock) && stock <= 0);
};

const Products = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const wishlistKey = `wishlist:${currentUser?.email || "guest"}`;

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sortType, setSortType] = useState("relevance");
  const [sortOpen, setSortOpen] = useState(false);
  const [hoveredSort, setHoveredSort] = useState("");
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem(wishlistKey)) ||
      JSON.parse(localStorage.getItem("wishlist")) ||
      []
  );

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:8080/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleWishlist = (item) => {
    const updated = wishlist.find((product) => product.name === item.name)
      ? wishlist.filter((product) => product.name !== item.name)
      : [...wishlist, item];

    setWishlist(updated);
    localStorage.setItem(wishlistKey, JSON.stringify(updated));
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  let filtered = (products || []).filter(
    (item) =>
      (!category ||
        item.category?.toLowerCase() === category?.toLowerCase()) &&
      (item.name || "").toLowerCase().includes(search.toLowerCase())
  );

  if (sortType === "low") filtered.sort((a, b) => a.price - b.price);
  if (sortType === "high") filtered.sort((a, b) => b.price - a.price);

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <main style={styles.container}>
        <h1 style={styles.title}>Products For You</h1>

        <div style={styles.layout}>
          <aside style={styles.sidebar}>
            <h3 style={styles.sidebarTitle}>Sort by</h3>

            <div style={styles.dropdownWrapper}>
              <button
                type="button"
                style={styles.dropdown}
                onClick={() => setSortOpen((open) => !open)}
              >
                {sortOptions.find((option) => option.value === sortType)?.label}
                <span style={{
                  ...styles.dropdownArrow,
                  ...(sortOpen ? styles.dropdownArrowOpen : {})
                }}>
                  ▾
                </span>
              </button>
              {sortOpen && (
                <div style={styles.dropdownMenu}>
                  {sortOptions.map((option) => (
                    <button
                      type="button"
                      key={option.value}
                      style={
                        hoveredSort === option.value
                          ? styles.dropdownOptionActive
                          : styles.dropdownOption
                      }
                      onMouseEnter={() => setHoveredSort(option.value)}
                      onMouseLeave={() => setHoveredSort("")}
                      onClick={() => {
                        setSortType(option.value);
                        setSortOpen(false);
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <h3
              style={{
                ...styles.categoryTitle,
                ...(sortOpen ? styles.categoryTitleMenuOpen : {})
              }}
            >
              Shop by Category
            </h3>

            <button
              style={{
                ...styles.category,
                ...(!category ? styles.activeCategory : {})
              }}
              onClick={() => navigate("/products")}
            >
              All Categories
            </button>

            {categories.map((cat) => (
              <button
                key={cat.value}
                style={{
                  ...styles.category,
                  ...(category === cat.value ? styles.activeCategory : {})
                }}
                onClick={() => navigate(`/products/${cat.value}`)}
              >
                {cat.name}
              </button>
            ))}
          </aside>

          <section style={styles.grid}>
            {filtered.map((item) => {
              const unavailable = isProductUnavailable(item);

              return (
              <article
                key={item.id || item.name}
                style={{
                  ...styles.card,
                  ...(unavailable ? styles.unavailableCard : {})
                }}
              >
                <button
                  style={styles.heart}
                  onClick={() => toggleWishlist(item)}
                  aria-label="Toggle wishlist"
                >
                  {wishlist.find((product) => product.name === item.name) ? (
                    <FaHeart color="#f59e0b" />
                  ) : (
                    <FaRegHeart />
                  )}
                </button>

                <img
                  src={getProductImage(item.image)}
                  style={styles.image}
                  alt={item.name}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <h2 style={styles.productName}>{item.name}</h2>
                <p style={styles.price}>{"\u20B9"}{item.price}</p>

                <button
                  type="button"
                  style={{
                    ...styles.buyBtn,
                    ...(unavailable ? styles.viewBtn : {})
                  }}
                  onClick={() => {
                    navigate(`/product/${item.id}`, {
                      state: { product: item }
                    });
                  }}
                >
                  {unavailable ? "View Details" : "Buy Now"}
                </button>
              </article>
              );
            })}
          </section>
        </div>
      </main>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f5"
  },

  container: {
    padding: "34px 40px 50px"
  },

  title: {
    margin: "0 0 24px",
    fontSize: "34px",
    lineHeight: 1.1
  },

  layout: {
    display: "flex",
    gap: "24px",
    alignItems: "flex-start",
    paddingLeft: 0,
    paddingTop: 0
  },

  sidebar: {
    width: "280px",
    background: "#fff",
    padding: "20px 22px",
    borderRadius: "16px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
    border: "1px solid #f0f0f0",
    boxSizing: "border-box",
    position: "sticky",
    top: "112px",
    zIndex: 50,
    flex: "0 0 280px"
  },

  sidebarTitle: {
    margin: "0 0 12px",
    fontSize: "18px",
    lineHeight: 1.1
  },

  dropdownWrapper: {
    position: "relative",
    width: "100%"
  },

  dropdown: {
    width: "100%",
    height: "42px",
    padding: "0 13px",
    border: "1px solid #d8d8d8",
    borderRadius: "10px",
    background: "#fff",
    fontSize: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
    color: "#111",
    boxSizing: "border-box"
  },

  dropdownArrow: {
    color: "#8a5a12",
    fontSize: "16px",
    lineHeight: 1,
    transition: "transform 0.16s ease"
  },

  dropdownArrowOpen: {
    transform: "rotate(180deg)"
  },

  dropdownMenu: {
    position: "absolute",
    top: "calc(100% + 2px)",
    left: 0,
    right: 0,
    zIndex: 20,
    overflow: "hidden",
    border: "1px solid #f59e0b",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 8px 18px rgba(0,0,0,0.12)"
  },

  dropdownOption: {
    display: "block",
    width: "100%",
    border: 0,
    padding: "11px 14px",
    textAlign: "left",
    background: "#fff",
    color: "#18181b",
    fontSize: "15px",
    cursor: "pointer"
  },

  dropdownOptionActive: {
    display: "block",
    width: "100%",
    border: 0,
    padding: "11px 14px",
    textAlign: "left",
    background: "#f59e0b",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer"
  },

  categoryTitle: {
    margin: "24px 0 13px",
    fontSize: "18px",
    lineHeight: 1.1
  },

  categoryTitleMenuOpen: {
    marginTop: "136px"
  },

  category: {
    width: "100%",
    textAlign: "left",
    minHeight: "39px",
    padding: "0 13px",
    cursor: "pointer",
    marginTop: "8px",
    borderRadius: "10px",
    border: "none",
    background: "#f7f7f7",
    fontSize: "15px",
    color: "#111",
    display: "flex",
    alignItems: "center",
    transition: "background 0.16s ease, color 0.16s ease"
  },

  activeCategory: {
    background: "#fff4df",
    color: "#f59e0b",
    fontWeight: "700"
  },

  grid: {
    flex: 1,
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "24px"
  },

  card: {
    background: "#fff",
    padding: "26px 22px",
    borderRadius: "20px",
    textAlign: "center",
    position: "relative",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    minHeight: "360px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "hidden",
    boxSizing: "border-box"
  },

  heart: {
    position: "absolute",
    top: "18px",
    right: "18px",
    cursor: "pointer",
    fontSize: "18px",
    border: "none",
    background: "transparent"
  },

  image: {
    width: "100%",
    maxWidth: "190px",
    height: "160px",
    objectFit: "contain",
    margin: "16px auto 14px",
    display: "block"
  },

  productName: {
    minHeight: "48px",
    margin: "0 0 10px",
    fontSize: "20px"
  },

  price: {
    fontWeight: "800",
    margin: "10px 0",
    fontSize: "18px"
  },

  unavailableCard: {
    opacity: 0.72
  },

  buyBtn: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "12px 28px",
    borderRadius: "10px",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "500",
    fontSize: "14px",
    fontFamily: "Segoe UI, sans-serif",
    letterSpacing: "0"
  },

  outOfStockBtn: {
    background: "#f3f4f6",
    color: "#b91c1c",
    border: "1px solid #fecaca",
    cursor: "not-allowed",
    boxShadow: "none"
  },

  viewBtn: {
    background: "#fff7ed",
    color: "#f59e0b",
    border: "1px solid #f59e0b",
    boxShadow: "none"
  }
};

export default Products;
