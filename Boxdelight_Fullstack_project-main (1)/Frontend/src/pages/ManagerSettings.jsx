import React from "react";
import {
  FaHome,
  FaBoxOpen,
  FaShoppingBag,
  FaUsers,
  FaChartBar,
  FaTags,
  FaFileAlt,
  FaCog,
  FaEnvelope,
  FaPalette,
  FaCreditCard
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import logo from "../assets/logo.png";
const admins = [
  {
    name: "Admin",
    email: "boxdelightcare@gmail.com",
    role: "Super Admin",
    status: "Active"
  },

  {
    name: "Riya Sharma",
    email: "manager@boxdelight.com",
    role: "Manager",
    status: "Active"
  },


];

const ManagerSettings = () => {
const navigate = useNavigate();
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

    <h2 style={styles.logo}>
      BoxDelight
    </h2>
 
  </div>

</div>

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
          Settings
        </h1>

        {/* TABS */}

       

        {/* ADMIN SECTION */}

        <div style={styles.card}>

          <div style={styles.headerRow}>

            <h2>
              Admins
            </h2>

          

          </div>

        
          <table style={styles.table}>

            <thead>

              <tr>

                <th style={styles.th}>
                  Name
                </th>

                <th style={styles.th}>
                  Email
                </th>

                <th style={styles.th}>
                  Role
                </th>

                <th style={styles.th}>
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {admins.map((admin, index) => (

                <tr key={index}>

                  <td style={styles.td}>
                    {admin.name}
                  </td>

                  <td style={styles.td}>
                    {admin.email}
                  </td>

                  <td style={styles.td}>
                    {admin.role}
                  </td>

                  <td style={styles.td}>

                    <span
                      style={
                        admin.status === "Active"
                          ? styles.activeStatus
                          : styles.inactiveStatus
                      }
                    >
                      {admin.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* SETTINGS CARDS */}

        <div style={styles.grid}>

          <div style={styles.settingCard}>

            <FaUsers style={styles.icon} />

            <h3>
              User Roles & Permissions
            </h3>

            <p style={styles.text}>
              Define roles and permissions for admin users.
            </p>

            <button style={styles.manageBtn} onClick={() => navigate("/manager-customers")}>
              Manage Roles
            </button>

          </div>

          <div style={styles.settingCard}>

            <FaEnvelope style={styles.icon} />

            <h3>
              Email Settings
            </h3>

            <p style={styles.text}>
              Configure email notifications and templates.
            </p>

            <button style={styles.manageBtn} onClick={() => navigate("/manager-support")}>
              Configure Email
            </button>

          </div>

          <div style={styles.settingCard}>

            <FaCreditCard style={styles.icon} />

            <h3>
              Payment Settings
            </h3>

            <p style={styles.text}>
              Setup payment gateways and billing info.
            </p>

            <button style={styles.manageBtn} onClick={() => navigate("/manager-analytics")}>
              Manage Payments
            </button>

          </div>

          <div style={styles.settingCard}>

            <FaPalette style={styles.icon} />

            <h3>
              Appearance
            </h3>

            <p style={styles.text}>
              Customize admin dashboard appearance.
            </p>

            <button style={styles.manageBtn} onClick={() => navigate("/manager-profile")}>
              Customize
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ManagerSettings;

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

  logo: {
    fontSize: "30px",
    color: "#f59e0b",
    marginBottom: "40px",
    fontWeight: "700"
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    flex: 1
  },
logoutBtn: {
  width: "100%",
  marginTop: "40px",
  padding: "16px",
  border: "none",
  borderRadius: "18px",
  background: "#fff1f2",
  color: "#ef4444",
  fontSize: "16px",
  fontWeight: "500",
  cursor: "pointer",
  boxShadow: "none"
},
dashboardText: {
  margin: 0,
  fontSize: "14px",
  color: "#b17a38",
  fontWeight: "500"
},
  activeBtn: {
    background: "#fff7ed",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#f59e0b",
    fontWeight: "700",
    cursor: "pointer"
  },

  menuBtn: {
    background: "#f8f9fa",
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

  main: {
    flex: 1,
    height: "100vh",
    overflowY: "auto",
    padding: "30px",
    boxSizing: "border-box"
  },

  title: {
    fontSize: "38px",
    marginBottom: "25px",
    color: "#18181b"
  },

  tabs: {
    display: "flex",
    gap: "14px",
    marginBottom: "30px",
    flexWrap: "wrap"
  },

  tabBtn: {
    background: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    color: "#666"
  },

  activeTab: {
    background: "#fff7ed",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    color: "#f59e0b",
    fontWeight: "700"
  },

  card: {
    background: "white",
    borderRadius: "20px",
    padding: "25px"
  },

  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },

  addBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  },

  searchInput: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    marginBottom: "20px",
    outline: "none"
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

  td: {
    padding: "18px 16px",
    borderBottom: "1px solid #f1f1f1",
    color: "#444"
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

  smallBtn: {
    background: "#fff7ed",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    color: "#f59e0b",
    cursor: "pointer"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: "20px",
    marginTop: "30px"
  },

  settingCard: {
    background: "white",
    borderRadius: "20px",
    padding: "25px"
  },

  icon: {
    fontSize: "28px",
    color: "#f59e0b",
    marginBottom: "15px"
  },

  text: {
    color: "#777",
    marginTop: "10px",
    marginBottom: "20px",
    lineHeight: "24px"
  },

  manageBtn: {
    background: "#fff7ed",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    color: "#f59e0b",
    cursor: "pointer"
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
  background: "white",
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
  fontSize: "22px",
  fontWeight: "700",
  color: "#000",
  margin: 0
}

};
