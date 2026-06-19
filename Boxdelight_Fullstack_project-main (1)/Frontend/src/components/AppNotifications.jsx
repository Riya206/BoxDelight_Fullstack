import React, { createContext, useContext, useEffect, useState } from "react";

const NotificationContext = createContext(null);

export const useNotification = () => useContext(NotificationContext);

const AppNotifications = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const notify = (message, type = "info") => {
    const id = Date.now() + Math.random();
    const displayMessage = formatNotificationMessage(message);

    setNotifications((current) => [
      ...current,
      {
        id,
        message: displayMessage,
        type
      }
    ]);

    setTimeout(() => {
      setNotifications((current) =>
        current.filter((item) => item.id !== id)
      );
    }, 2800);
  };

  useEffect(() => {
    const originalAlert = window.alert;

    window.alert = (message) => {
      notify(message);
    };

    return () => {
      window.alert = originalAlert;
    };
  }, []);

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}

      <div style={styles.stack}>
        {notifications.map((item) => (
          <div
            key={item.id}
            style={{
              ...styles.toast,
              ...(item.type === "error" ? styles.error : {})
            }}
          >
            {item.message}
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

const formatNotificationMessage = (message) => {
  if (!message) return "";

  if (typeof message === "string") return message;

  if (message.message) return message.message;
  if (message.error) return message.error;

  try {
    return JSON.stringify(message);
  } catch {
    return "Something went wrong";
  }
};

const styles = {
  stack: {
    position: "fixed",
    top: "24px",
    right: "24px",
    zIndex: 9999,
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "360px"
  },

  toast: {
    background: "#111827",
    color: "#fff",
    padding: "14px 18px",
    borderRadius: "12px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
    fontSize: "15px",
    lineHeight: "1.4"
  },

  error: {
    background: "#b91c1c"
  }
};

export default AppNotifications;
