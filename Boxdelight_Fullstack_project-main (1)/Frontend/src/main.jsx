import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import AppNotifications from "./components/AppNotifications";
import "./responsive.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AppNotifications>
      <App />
    </AppNotifications>
  </BrowserRouter>
);
