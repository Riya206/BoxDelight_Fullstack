import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminEditProfile = () => {
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div style={styles.page}>
      {showToast && <div style={styles.toast}>Updated successfully</div>}

      <form style={styles.formBox} onSubmit={handleSubmit}>
        <h1 style={styles.title}>Edit Profile</h1>

        <label style={styles.label}>
          Old Email:
          <input
            style={styles.input}
            type="email"
            defaultValue="boxdelightcare@gmail.com"
            readOnly
          />
        </label>

        <label style={styles.label}>
          New Email:
          <input style={styles.input} type="email" placeholder="Enter new email" />
        </label>

        <label style={styles.label}>
          Password:
          <input style={styles.input} type="password" placeholder="Enter password" />
        </label>

        <label style={styles.label}>
          New Password:
          <input
            style={styles.input}
            type="password"
            placeholder="Enter new password"
          />
        </label>

        <div style={styles.actions}>
          <button
            type="button"
            style={styles.closeBtn}
            onClick={() => navigate("/admin-settings")}
          >
            Close
          </button>

          <button type="submit" style={styles.saveBtn}>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminEditProfile;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f1f1f1",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
    boxSizing: "border-box",
    fontFamily: "inherit"
  },
  formBox: {
    width: "100%",
    maxWidth: "520px",
    background: "white",
    borderRadius: "8px",
    padding: "34px",
    boxShadow: "0 10px 26px rgba(23,32,51,0.08)"
  },
  title: {
    margin: "0 0 28px",
    color: "#111",
    fontSize: "32px"
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "18px",
    color: "#111",
    fontWeight: "700"
  },
  input: {
    height: "48px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    padding: "0 14px",
    fontSize: "16px",
    outline: "none",
    boxSizing: "border-box"
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "14px",
    marginTop: "26px"
  },
  closeBtn: {
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    background: "white",
    color: "#111",
    padding: "13px 18px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer"
  },
  saveBtn: {
    border: "none",
    borderRadius: "8px",
    background: "#f59e0b",
    color: "white",
    padding: "13px 18px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer"
  },
  toast: {
    position: "fixed",
    top: "24px",
    right: "24px",
    background: "#16a34a",
    color: "white",
    padding: "14px 18px",
    borderRadius: "8px",
    fontWeight: "700",
    boxShadow: "0 10px 24px rgba(22,163,74,0.25)",
    zIndex: 10
  }
};
