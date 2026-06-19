import React, { useEffect, useState } from "react";
import axios from "axios";
import ShopNavbar from "../components/ShopNavbar";
import AccountDashboard from "../components/AccountDashboard";
import UserFooter from "../components/UserFooter";
const AddressPage = () => {
const user =
  JSON.parse(localStorage.getItem("user"));
const displayName =
  formatDisplayName(user?.name || user?.email?.split("@")[0] || "");
const addressKey =
  `addresses:${user?.email || "guest"}`;

 const [addresses, setAddresses] =
  useState(() =>
    JSON.parse(localStorage.getItem(addressKey)) || []
  );

const [editingId, setEditingId] =
  useState(null);

const [newAddress, setNewAddress] =
  useState({
    name: displayName,
    phone: "",
    address: ""
  });

useEffect(() => {
  localStorage.setItem(
    addressKey,
    JSON.stringify(addresses)
  );
}, [addresses, addressKey]);

useEffect(() => {
  const fetchAddresses = async () => {
    if (!user?.email) return;

    try {
      const response = await axios.get("http://localhost:8080/addresses", {
        params: { email: user.email }
      });
      const apiAddresses = response.data || [];

      if (apiAddresses.length) {
        setAddresses(apiAddresses);
      }
    } catch (error) {
      console.log(error);
    }
  };

  fetchAddresses();
}, [user?.email]);

  const handleDelete = async (id) => {

  const filtered =
    addresses.filter(
      (item) => item.id !== id
    );

  setAddresses(filtered);

  if (user?.email && id) {
    try {
      await axios.delete(`http://localhost:8080/addresses/${id}`);
    } catch (error) {
      console.log(error);
    }
  }
};

const handleEdit = (item) => {

  setEditingId(item.id);

  setNewAddress({
    name: item.name,
    phone: item.phone,
    address: item.address
  });
};

const handleSave = async () => {

  if (
    !newAddress.name ||
    !newAddress.phone ||
    !newAddress.address
  ) {
    alert("Fill all fields");
    return;
  }

  const payload = {
    id: editingId || undefined,
    customerEmail: user?.email || "guest",
    ...newAddress
  };

  let savedAddress = {
    id: editingId || Date.now(),
    ...payload
  };

  if (user?.email) {
    try {
      const response = await axios.post(
        "http://localhost:8080/addresses",
        payload
      );
      savedAddress = response.data || savedAddress;
    } catch (error) {
      console.log(error);
    }
  }

  if (editingId) {

    const updated =
      addresses.map((item) =>

        item.id === editingId

          ? savedAddress

          : item
      );

    setAddresses(updated);

    setEditingId(null);

  } else {

    setAddresses([
      ...addresses,
      savedAddress
    ]);
  }

  setNewAddress({
    name: displayName,
    phone: "",
    address: ""
  });
};
  return (

    <div style={styles.page}>

      <ShopNavbar />

      <div style={styles.accountLayout}>

        <AccountDashboard />

        <div style={styles.container}>

        <h1 style={styles.title}>
          My Addresses
        </h1>

        <div style={styles.grid}>

          {addresses.length === 0 && (
            <div style={styles.emptyAddress}>
              No saved addresses yet.
            </div>
          )}

          {addresses.map((item, index) => (

            <div
              key={index}
              style={styles.card}
            >

              <h2 style={styles.name}>
                {item.name}
              </h2>

              <p style={styles.phone}>
                {item.phone}
              </p>

              <p style={styles.address}>
                {item.address}
              </p>
<div style={styles.btnRow}>

  <button

    style={styles.editBtn}

    onClick={() =>
      handleEdit(item)
    }
  >
    Edit
  </button>

  <button

    style={styles.deleteBtn}

    onClick={() =>
      handleDelete(item.id)
    }
  >
    Delete
  </button>

</div>

            </div>

          ))}

        </div>

       <div style={styles.form}>

  <input
    type="text"
    placeholder="Name"
    value={newAddress.name}

    onChange={(e) =>
      setNewAddress({
        ...newAddress,
        name: e.target.value
      })
    }

    style={styles.input}
  />

  <input
    type="text"
    placeholder="Phone"
    value={newAddress.phone}

    onChange={(e) =>
      setNewAddress({
        ...newAddress,
        phone: e.target.value
      })
    }

    style={styles.input}
  />

  <textarea
    placeholder="Address"
    value={newAddress.address}

    onChange={(e) =>
      setNewAddress({
        ...newAddress,
        address: e.target.value
      })
    }

    style={styles.textarea}
  />

  <button
    style={styles.addBtn}
    onClick={handleSave}
  >

    {
      editingId
        ? "Save Address"
        : "+ Add New Address"
    }

  </button>

</div>

        </div>

      </div>

      <UserFooter />

    </div>
  );
};

export default AddressPage;

const formatDisplayName = (value) => {
  const cleanName = (value || "")
    .replace(/[0-9]/g, "")
    .trim();

  if (!cleanName) {
    return value || "";
  }

  return cleanName
    .split(" ")
    .filter(Boolean)
    .map(
      (part) =>
        part.charAt(0).toUpperCase() +
        part.slice(1).toLowerCase()
    )
    .join(" ");
};

const styles = {

  page: {
    minHeight: "100vh",
    background: "#f5f5f5"
  },

  container: {
    flex: 1
  },

  accountLayout: {
    display: "flex",
    gap: "30px",
    padding: "40px",
    alignItems: "flex-start"
  },

  title: {
    fontSize: "46px",
    marginBottom: "28px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(320px,1fr))",
    gap: "24px"
  },

  card: {
    background: "#fff",
    borderRadius: "18px",
    padding: "22px",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.05)"
  },

  name: {
    fontSize: "24px",
    marginBottom: "8px"
  },

  phone: {
    color: "#666",
    marginBottom: "14px"
  },

  address: {
    color: "#444",
    lineHeight: "1.7",
    marginBottom: "20px"
  },

  btnRow: {
    display: "flex",
    gap: "14px"
  },

  editBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700"
  },

  deleteBtn: {
    background: "#fff1f0",
    color: "#ef4444",
    border: "none",
    padding: "12px 20px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700"
  },
form: {
  marginTop: "28px",
  background: "#fff",
  padding: "22px",
  borderRadius: "18px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  alignItems: "stretch"
},

input: {
  padding: "13px 14px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "16px",
  outline: "none"
},

textarea: {
  padding: "13px 14px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "16px",
  outline: "none",
  minHeight: "76px",
  resize: "none"
},
  addBtn: {
    marginTop: "8px",
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "13px 24px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "16px",
    width: "240px",
    alignSelf: "center"
  },

  emptyAddress: {
    background: "#fff",
    borderRadius: "18px",
    padding: "24px",
    color: "#666",
    boxShadow: "0 4px 12px rgba(0,0,0,0.04)"
  }
};
