import React, { useEffect, useState } from "react";
import axios from "axios";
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
  FaEllipsisH,
  FaPlus,
  FaTimes,
  FaUpload,
  FaChevronDown
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import AdminPagination from "../components/AdminPagination";
import AdminPageActions from "../components/AdminPageActions";
import logo from "../assets/logo.png";
import box1 from "../assets/box1.png";
import box2 from "../assets/box2.png";
import box4 from "../assets/box4.png";
import box5 from "../assets/box5.png";
import box6 from "../assets/box6.png";
import box7 from "../assets/box7.png";
import box8 from "../assets/box8.png";
import box9 from "../assets/box9.png";
import box3 from "../assets/Box3.png";
import box10 from "../assets/Box10.png";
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

const productImages = {
  "box1.png": box1,
  "box2.png": box2,
  "box3.png": box3,
  "box4.png": box4,
  "box5.png": box5,
  "box6.png": box6,
  "box7.png": box7,
  "box8.png": box8,
  "box9.png": box9,
  "box10.png": box10,
  "box11.png": box11,
  "box12.png": box12,
  "box13.png": box13,
  "box14.png": box14,
  "box15.png": box15,
  "box16.png": box16,
  "box17.png": box17,
  "box18.png": box18,
  "box19.png": box19,
  "box20.png": box20,
  "box21.png": box21,
  "box22.png": box22,
  "box23.png": box23,
  "box24.png": box24,
  "box25.png": box25,
  "box26.png": box26,
  "box27.png": box27,
  "Box3.png": box3,
  "Box10.png": box10
};

const getProductImage = (image) => {
  if (!image) {
    return box1;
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
  return productImages[fileName] || productImages[fileName?.toLowerCase()] || box1;
};

const AdminProducts = () => {
const navigate = useNavigate();
const [search, setSearch] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All Categories");
const [currentPage, setCurrentPage] = useState(1);
const pageSize = 5;
 const [products, setProducts] = useState([

  
  ]);
const [orders, setOrders] = useState([]);
const [openStatusKey, setOpenStatusKey] = useState(null);
const [productStatuses, setProductStatuses] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("boxProductStatuses") || "{}");
  } catch {
    return {};
  }
});

const getDisplayStatus = (status) => {
  const value = String(status || "").trim().replaceAll("_", " ").toLowerCase();
  if (value === "cancelled" || value === "canceled") return "Cancelled";
  if (value === "delivered" || value === "completed") return "Delivered";
  return value ? value.replace(/\b\w/g, (letter) => letter.toUpperCase()) : "Ordered";
};

const getOrderQuantity = (order) => Math.max(1, Number(order.quantity || order.qty || 1));
const productKey = (product) => String(product.id || product.name || "").toLowerCase();
const productNameKey = (name) => String(name || "").trim().toLowerCase();

const getProductStock = (product, statusOverride) => {
  const status = statusOverride || product.status || "Active";
  if (status === "Inactive") return 0;

  const soldQuantity = orders.reduce((total, order) => {
    const isSameBox = productNameKey(order.boxName || order.productName || order.product) === productNameKey(product.name);
    const isCancelled = getDisplayStatus(order.paymentStatus || order.status) === "Cancelled";
    return isSameBox && !isCancelled ? total + getOrderQuantity(order) : total;
  }, 0);

  return Math.max(0, 25 - soldQuantity);
};

const productsWithInventory = (products || []).map((product) => {
  const status = productStatuses[productKey(product)] || product.status || "Active";
  return {
    ...product,
    status,
    stock: getProductStock(product, status)
  };
});

  const filteredProducts = productsWithInventory.filter((product) => {
    const searchText = search.trim().toLowerCase();
    const productName = (product.name || "").toLowerCase();
    const productCategory = (product.category || "").toLowerCase();
    const matchesSearch =
      !searchText ||
      productName.includes(searchText) ||
      productCategory.includes(searchText);
    const matchesCategory =
      selectedCategory === "All Categories" ||
      productCategory === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });
const productPageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
const safeProductPage = Math.min(currentPage, productPageCount);
const paginatedProducts = filteredProducts.slice(
  (safeProductPage - 1) * pageSize,
  safeProductPage * pageSize
);
const totalBoxes = productsWithInventory.length;

const activeBoxes = productsWithInventory.filter(
  product => (product.status || "Active") === "Active"
).length;

const outOfStockBoxes = productsWithInventory.filter(
  product => product.stock <= 0
).length;
const [showForm, setShowForm] = useState(false);
const [newProduct, setNewProduct] = useState({
  name: "",
  description: "",
  price: "",
  category: "",
  image: "",

  items: [
    "",
    "",
    "",
    "",
    ""
  ],

  options: [
    ["","",""],
    ["","",""],
    ["","",""],
    ["","",""],
    ["","",""]
  ]
});
useEffect(() => {
  

  fetchProducts();
  fetchOrders();

}, []);

useEffect(() => {
  setCurrentPage(1);
}, [search, selectedCategory]);

const fetchProducts = async () => {

  try {

    const response = await axios.get(
      "http://localhost:8080/products"
    );

    setProducts(response.data);

  } catch(error) {

    console.log(error);
  }
};
const fetchOrders = async () => {
  try {
    const response = await axios.get("http://localhost:8080/admin/orders");
    setOrders(Array.isArray(response.data) ? response.data : []);
  } catch (error) {
    console.log(error);
    setOrders([]);
  }
};

const handleStatusChange = async (product, status) => {
  const nextStatuses = {
    ...productStatuses,
    [productKey(product)]: status
  };
  setProductStatuses(nextStatuses);
  localStorage.setItem("boxProductStatuses", JSON.stringify(nextStatuses));

  if (product?.id) {
    try {
      await axios.put(
        `http://localhost:8080/products/${product.id}/status`,
        null,
        { params: { status } }
      );
    } catch (error) {
      console.log(error);
    }
  }
};

const handleAddProduct = async () => {

  if (
    !newProduct.name ||
    !newProduct.price ||
    !newProduct.category
  ) {

    alert("Fill all fields");
    return;
  }

  try {

    const response = await axios.post(
      "http://localhost:8080/products",
     {
  name: newProduct.name,
  description: newProduct.description,
  price: Number(newProduct.price),
  category: newProduct.category.toLowerCase(),
  image: newProduct.image,
  items: newProduct.items,
  options: newProduct.options
}
    );

    setProducts([
      response.data,
      ...products
    ]);

    alert("Product Added Successfully");

    setShowForm(false);
    setNewProduct({
  name: "",
  description: "",
  price: "",
  category: "",
  image: "",

  items: [
    "",
    "",
    "",
    "",
    ""
  ],

  options: [
    ["","",""],
    ["","",""],
    ["","",""],
    ["","",""],
    ["","",""]
  ]
});
 } catch(error) {

  console.log(error);
  console.log(error.response);

  alert(
    error.response?.data?.message ||
    error.message ||
    "Failed to Add Product"
  );
 }
};

const handleImageUpload = (event) => {
  const file = event.target.files?.[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image file");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    setNewProduct((current) => ({
      ...current,
      image: reader.result
    }));
  };
  reader.readAsDataURL(file);
};
const handleDelete = async (id) => {

  try {

    await axios.delete(
      `http://localhost:8080/products/${id}`
    );

    const updatedProducts =
      products.filter(
        (product) => product.id !== id
      );

    setProducts(updatedProducts);

    alert("Product Deleted");

  } catch (error) {

    console.log(error);

    alert("Delete Failed");
  }
};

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
    style={styles.activeBtn}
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
    style={styles.menuBtn}
    onClick={() => navigate("/admin-categories")}
  >
    <FaTags />
    Categories
  </button>

  <button style={styles.menuBtn} onClick={() => navigate("/admin-managers")}>
    <FaUsers />
    Managers
  </button>

  <button style={styles.menuBtn} onClick={() => navigate("/admin-subscription-updates")}><FaBell />Subscription Updates</button>
          <button style={styles.menuBtn} onClick={() => navigate("/admin-reports")}>
    <FaFileAlt />
    Reports
  </button>
</div>
      </div>

      {/* MAIN */}

      <div style={styles.main}>
        <AdminPageActions />

        <h1 style={styles.title}>
         Subscription Boxes
        </h1>

        {/* STATS */}

        <div style={styles.statsGrid}>

          <div style={styles.statCard}>
            
            <div>
              <h3 style={styles.cardTitle}>
                Total Boxes
              </h3>

         <h2 style={styles.statValue}>{totalBoxes}</h2>

              <p style={styles.sub}>
                +10 this month
              </p>
            </div>
          </div>

          <div style={styles.statCard}>
            
            <div>
              <h3 style={styles.cardTitle}>
                Active Boxes
              </h3>

              <h2 style={styles.statValue}>{activeBoxes}</h2>

              <p style={styles.sub}>
                +8 this month
              </p>
            </div>
          </div>

          <div style={styles.statCard}>
            
            <div>
              <h3 style={styles.cardTitle}>
                Out of Stock
              </h3>

              <h2 style={styles.statValue}>{outOfStockBoxes}</h2>

              <p style={styles.sub}>
                -2 this month
              </p>
            </div>
          </div>

        </div>

        {/* SEARCH */}

        <div style={styles.searchRow}>

          <div style={styles.searchBox}>

            <FaSearch />

            <input
              type="text"
              placeholder="Search boxes by name or category"
              style={styles.searchInput}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

          </div>

          <select
            style={styles.select}
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option>All Categories</option>
            <option>Beauty</option>
            <option>Hair</option>
            <option>Relaxation</option>
            <option>Teen</option>
            <option>Nail</option>
          </select>

        </div>

        {/* FILTERS */}

        <div style={styles.filterRow}>

          
        </div>

        {/* TABLE */}

        <div style={styles.tableCard}>

          <div style={styles.tableTop}>

            <h2>
              Subscription Boxes
            </h2>

        <div style={styles.topBar}>

  <button
    style={styles.submitBtn}
    onClick={() => setShowForm(true)}
  >
    + Add Box
  </button>

</div>



          </div>
          {showForm && (
            <div style={styles.modalOverlay}>
              <div style={styles.modalCard}>
                <div style={styles.modalHeader}>
                  <button style={styles.backFormBtn} onClick={() => setShowForm(false)}>
                    <FaArrowLeft /> Back
                  </button>
                  <div>
                    <span style={styles.modalEyebrow}>PRODUCT CATALOG</span>
                    <h2 style={styles.modalTitle}>Add New Subscription Box</h2>
                  </div>
                  <button
                    style={styles.closeFormBtn}
                    onClick={() => setShowForm(false)}
                    aria-label="Close add box form"
                  >
                    <FaTimes />
                  </button>
                </div>

                <div style={styles.modalBody}>
                  <div style={styles.formGrid}>
                    <label style={styles.fieldGroup}>
                      <span style={styles.fieldLabel}>Box Name *</span>
                      <input
                        type="text"
                        placeholder="Enter subscription box name"
                        style={styles.formInput}
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      />
                    </label>

                    <label style={styles.fieldGroup}>
                      <span style={styles.fieldLabel}>Category *</span>
                      <select
                        style={styles.formInput}
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                      >
                        <option value="">Select category</option>
                        <option value="Beauty">Beauty &amp; Skincare</option>
                        <option value="Hair">Hair Care</option>
                        <option value="Relaxation">Relaxation &amp; Selfcare</option>
                        <option value="Teen">Teen Care</option>
                        <option value="Nail">Nail &amp; Cuticle Care</option>
                      </select>
                    </label>

                    <label style={styles.fieldGroup}>
                      <span style={styles.fieldLabel}>Price *</span>
                      <input
                        type="number"
                        min="0"
                        placeholder="Selling price"
                        style={styles.formInput}
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      />
                    </label>

                    <div style={styles.fieldGroup}>
                      <span style={styles.fieldLabel}>Box Image</span>
                      <label style={styles.uploadBox}>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={handleImageUpload}
                          style={{ display: "none" }}
                        />
                        {newProduct.image ? (
                          <img src={newProduct.image} alt="New box preview" style={styles.uploadPreview} />
                        ) : (
                          <>
                            <FaUpload />
                            <span>Upload product image</span>
                            <small>PNG, JPG or WEBP</small>
                          </>
                        )}
                      </label>
                    </div>

                    <label style={{ ...styles.fieldGroup, gridColumn: "1 / -1" }}>
                      <span style={styles.fieldLabel}>Description</span>
                      <textarea
                        placeholder="Describe the box, routine, and key benefits"
                        style={styles.descriptionInput}
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                      />
                    </label>
                  </div>

                  <div style={styles.sectionHeadingRow}>
                    <div>
                      <h3 style={styles.sectionHeading}>Customize Box Products</h3>
                      <p style={styles.sectionCopy}>Add each product type and the three choices customers can select.</p>
                    </div>
                    <span style={styles.slotBadge}>5 product slots</span>
                  </div>

                  <div style={styles.productSlotsGrid}>
                    {newProduct.items.map((item, index) => (
                      <div key={index} style={styles.productSlotCard}>
                        <span style={styles.productSlotNumber}>{index + 1}</span>
                        <label style={styles.fieldGroup}>
                          <span style={styles.fieldLabel}>Product Type</span>
                          <input
                            type="text"
                            placeholder={`e.g. ${index === 0 ? "Cleanser" : "Product type"}`}
                            style={styles.optionInput}
                            value={item}
                            onChange={(e) => {
                              const updatedItems = [...newProduct.items];
                              updatedItems[index] = e.target.value;
                              setNewProduct({ ...newProduct, items: updatedItems });
                            }}
                          />
                        </label>

                        <span style={styles.choiceLabel}>Customer choices</span>
                        {newProduct.options[index].map((opt, optIndex) => (
                          <input
                            key={optIndex}
                            type="text"
                            style={styles.optionInput}
                            placeholder={`Choice ${optIndex + 1}`}
                            value={opt}
                            onChange={(e) => {
                              const updatedOptions = newProduct.options.map((options) => [...options]);
                              updatedOptions[index][optIndex] = e.target.value;
                              setNewProduct({ ...newProduct, options: updatedOptions });
                            }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={styles.modalFooter}>
                  <button style={styles.cancelFormBtn} onClick={() => setShowForm(false)}>
                    Cancel
                  </button>
                  <button style={styles.saveBoxBtn} onClick={handleAddProduct}>
                    <FaPlus /> Add Box
                  </button>
                </div>
              </div>
            </div>
          )}

          <div style={styles.tableWrap}>
          <table style={styles.table}>

            <thead>

              <tr>

                <th style={styles.th}>
                  Box Name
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

    <tr key={index}>

      <td style={styles.td}>

        <div style={styles.productInfo}>

          <img
            src={getProductImage(product.image)}
            alt={product.name}
            style={styles.productImage}
            onError={(event) => {
              event.currentTarget.src = box1;
            }}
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
<td style={styles.td}>
  {product.category}
</td>

<td style={styles.td}>
  ₹{product.price}
</td>
<td style={styles.td}>
  {product.stock}
</td>
      <td style={styles.td}>

        <div
          style={{
            ...styles.statusDropdown,
            ...(openStatusKey === productKey(product) ? styles.statusDropdownOpen : {})
          }}
        >
          <button
            type="button"
            style={{
              ...styles.statusSelect,
              ...(product.status === "Active" ? styles.activeSelect : styles.inactiveSelect)
            }}
            onClick={() => {
              const key = productKey(product);
              setOpenStatusKey(openStatusKey === key ? null : key);
            }}
          >
            <span>{product.status || "Active"}</span>
            <FaChevronDown
              style={{
                ...styles.statusChevron,
                transform:
                  openStatusKey === productKey(product)
                    ? "rotate(180deg)"
                    : "rotate(0deg)"
              }}
            />
          </button>

          {openStatusKey === productKey(product) && (
            <div style={styles.statusMenu}>
              {["Active", "Inactive"].map((status) => {
                const isSelected = product.status === status;

                return (
                  <div
                    key={status}
                    role="option"
                    tabIndex={0}
                    aria-selected={isSelected}
                    style={styles.statusOption}
                    onMouseEnter={(event) => {
                      event.currentTarget.style.background = "#f59e0b";
                      event.currentTarget.style.color = "#ffffff";
                    }}
                    onMouseLeave={(event) => {
                      event.currentTarget.style.background = "#ffffff";
                      event.currentTarget.style.color = "#111827";
                    }}
                    onClick={() => {
                      handleStatusChange(product, status);
                      setOpenStatusKey(null);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleStatusChange(product, status);
                        setOpenStatusKey(null);
                      }
                    }}
                  >
                    {status}
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </td>
      <td style={styles.td}>

  <button
    style={styles.deleteBtn}
    onClick={() => handleDelete(product.id)}
  >
    Delete
  </button>

</td>

    </tr>

  ))}

</tbody>
           

          </table>
          </div>

          <AdminPagination
            page={safeProductPage}
            pageSize={pageSize}
            totalItems={filteredProducts.length}
            onPageChange={setCurrentPage}
            label="boxes"
          />

        </div>

      </div>

    </div>
  );
};

export default AdminProducts;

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
    color: "#000",
    marginBottom: "40px"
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
  topBar: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "25px"
},

addBtn: {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "14px 26px",
  borderRadius: "12px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",

},

modalOverlay: {
  position: "fixed",
  inset: 0,
  zIndex: 1000,
  background: "rgba(17, 24, 39, 0.58)",
  display: "grid",
  placeItems: "center",
  padding: "24px"
},

modalCard: {
  width: "min(980px, 100%)",
  maxHeight: "92vh",
  background: "#fff",
  borderRadius: "16px",
  boxShadow: "0 24px 70px rgba(15, 23, 42, 0.28)",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  border: "1px solid #fde6bd"
},

modalHeader: {
  display: "grid",
  gridTemplateColumns: "auto 1fr auto",
  alignItems: "center",
  gap: "18px",
  padding: "20px 24px",
  borderBottom: "1px solid #eee7dc",
  background: "#fffdf9"
},

modalEyebrow: {
  color: "#b45309",
  fontSize: "12px",
  fontWeight: "800",
  letterSpacing: "0.08em"
},

modalTitle: {
  margin: "3px 0 0",
  fontSize: "24px",
  color: "#171717"
},

backFormBtn: {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  border: "1px solid #f0d5a7",
  background: "#fff7ed",
  color: "#92400e",
  padding: "10px 14px",
  borderRadius: "8px",
  fontWeight: "700",
  cursor: "pointer"
},

closeFormBtn: {
  width: "40px",
  height: "40px",
  display: "grid",
  placeItems: "center",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  background: "#fff",
  color: "#374151",
  cursor: "pointer"
},

modalBody: {
  padding: "24px",
  overflowY: "auto"
},

formGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "18px"
},

fieldGroup: {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  minWidth: 0
},

fieldLabel: {
  color: "#3f3f46",
  fontSize: "13px",
  fontWeight: "700"
},

formInput: {
  padding: "14px",
  borderRadius: "8px",
  border: "1px solid #d7d9de",
  fontSize: "15px",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
  background: "#fff"
},

descriptionInput: {
  minHeight: "96px",
  resize: "vertical",
  padding: "14px",
  borderRadius: "8px",
  border: "1px solid #d7d9de",
  fontSize: "15px",
  fontFamily: "inherit",
  boxSizing: "border-box"
},

uploadBox: {
  minHeight: "112px",
  border: "1px dashed #d79a32",
  borderRadius: "8px",
  background: "#fffbf3",
  color: "#a15c00",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "5px",
  cursor: "pointer",
  overflow: "hidden"
},

uploadPreview: {
  width: "100%",
  height: "112px",
  objectFit: "contain",
  background: "#fff"
},

sectionHeadingRow: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  gap: "16px",
  margin: "28px 0 14px"
},

sectionHeading: {
  margin: 0,
  fontSize: "19px",
  color: "#1f2937"
},

sectionCopy: {
  margin: "5px 0 0",
  color: "#6b7280",
  fontSize: "13px"
},

slotBadge: {
  background: "#fff7ed",
  color: "#b45309",
  border: "1px solid #fed7aa",
  borderRadius: "999px",
  padding: "7px 11px",
  fontSize: "12px",
  fontWeight: "700",
  whiteSpace: "nowrap"
},

productSlotsGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(245px, 1fr))",
  gap: "14px"
},

productSlotCard: {
  position: "relative",
  display: "flex",
  flexDirection: "column",
  gap: "9px",
  padding: "18px",
  border: "1px solid #e4e4e7",
  borderRadius: "8px",
  background: "#fafafa",
  boxSizing: "border-box",
  minWidth: 0
},

productSlotNumber: {
  position: "absolute",
  top: "12px",
  right: "12px",
  width: "26px",
  height: "26px",
  display: "grid",
  placeItems: "center",
  borderRadius: "50%",
  background: "#f59e0b",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "800"
},

choiceLabel: {
  marginTop: "4px",
  color: "#6b7280",
  fontSize: "12px",
  fontWeight: "700"
},

optionInput: {
  width: "100%",
  minHeight: "34px",
  padding: "8px 10px",
  border: "1px solid #d1d5db",
  borderRadius: "6px",
  fontSize: "14px",
  boxSizing: "border-box",
  outline: "none"
},

submitBtn: {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "14px 22px",
  borderRadius: "12px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  height: "52px",
  whiteSpace: "nowrap"
},

saveBoxBtn: {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "13px 22px",
  borderRadius: "8px",
  fontSize: "15px",
  fontWeight: "700",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px"
},

modalFooter: {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  padding: "16px 24px",
  borderTop: "1px solid #eee7dc",
  background: "#fffdf9"
},

cancelFormBtn: {
  background: "#fff",
  color: "#374151",
  border: "1px solid #d1d5db",
  padding: "13px 22px",
  borderRadius: "8px",
  fontSize: "15px",
  fontWeight: "700",
  cursor: "pointer"
},
dashboardText: {
  margin: 0,
  fontSize: "14px",
  color: "#92400e",
  fontWeight: "500"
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
    minHeight: "112px",
    fontSize: "30px"
  },

  cardTitle: {
    margin: 0,
    color: "#777",
    fontSize: "15px"
  },
  statValue: {
    margin: "18px 0 16px",
    fontSize: "34px",
    lineHeight: 1
  },

  sub: {
    color: "#999",
    fontSize: "14px",
    margin: 0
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
  searchRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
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
    background: "white",
    minWidth: "160px"
  },
  statusDropdown: {
    position: "relative",
    width: "108px",
    zIndex: 5
  },
  statusDropdownOpen: {
    zIndex: 500
  },
  statusSelect: {
    border: "1px solid #f0d5a7",
    borderRadius: "10px",
    padding: "9px 12px",
    fontWeight: "700",
    outline: "none",
    cursor: "pointer",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px"
  },
  activeSelect: {
    background: "#dcfce7",
    color: "#15803d"
  },
  inactiveSelect: {
    background: "#fee2e2",
    color: "#b91c1c"
  },
  statusChevron: {
    width: "12px",
    height: "12px",
    flexShrink: 0,
    lineHeight: 1,
    transition: "transform 0.16s ease"
  },
  statusMenu: {
    position: "absolute",
    top: "calc(100% + 4px)",
    left: 0,
    right: 0,
    zIndex: 600,
    overflow: "hidden",
    background: "#ffffff",
    border: "1px solid #f59e0b",
    borderRadius: "8px",
    boxShadow: "0 12px 28px rgba(15, 23, 42, 0.16)"
  },
  statusOption: {
    boxSizing: "border-box",
    width: "100%",
    padding: "9px 14px",
    background: "#ffffff",
    color: "#111827",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "14px",
    lineHeight: 1.4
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
productInfo: {
  display: "flex",
  alignItems: "center",
  gap: "14px"
},

productImage: {
  width: "55px",
  height: "55px",
  borderRadius: "10px",
  objectFit: "cover"
},

productName: {
  fontWeight: "600"
},

categoryText: {
  color: "#888",
  fontSize: "14px",
  marginTop: "4px"
},
  filterBtn: {
    background: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    color: "#666"
  },

  tableCard: {
    background: "white",
    marginTop: "30px",
    borderRadius: "20px",
    padding: "25px"
  },

  tableTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px"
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

  table: {
    width: "100%",
    minWidth: "820px",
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
    color: "#444"
  },

  productInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  productImg: {
    width: "50px",
    height: "50px",
    borderRadius: "10px",
    objectFit: "cover"
  },

  activeStatus: {
    background: "#dce8c4",
    color: "#6c7b39",
    padding: "6px 12px",
    borderRadius: "10px"
  },

  promoStatus: {
    background: "#ffe6c9",
    color: "#d37a00",
    padding: "6px 12px",
    borderRadius: "10px"
  },

  outStatus: {
    background: "#ffd8d2",
    color: "#d04c2e",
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
topBar: {
  display: "flex",
  justifyContent: "flex-end",
  marginBottom: "20px"
},

addBtn: {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "12px 22px",
  borderRadius: "12px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer"
},
deleteBtn: {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600"
}
};
