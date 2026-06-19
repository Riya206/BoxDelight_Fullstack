import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Boxes from "./pages/Boxes";
import HowItWorks from "./pages/HowItWorks";
import Pricing from "./pages/Pricing";
import Reviews from "./pages/Reviews";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import TermsPage from "./pages/TermsPage";
import UserPage from "./pages/UserPage";
import Products from "./pages/Products";
import GoogleUser from "./pages/GoogleUser";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import PlaceOrder from "./pages/PlaceOrder";
import OrderSuccess from "./pages/OrderSuccess";
import SubscriptionSchedule from "./pages/SubscriptionSchedule";
import SubscriptionDetails from "./pages/SubscriptionDetails";
import CancelSubscription from "./pages/CancelSubscription";
import SubscriptionCancelled from "./pages/SubscriptionCancelled";
import ChangeDeliveryDate from "./pages/ChangeDeliveryDate";
import SkipDelivery from "./pages/SkipDelivery";
import PauseSubscription from "./pages/PauseSubscription";
import UserProfile from "./pages/UserProfile";
import OrdersPage from "./pages/OrdersPage";
import OrderDetails from "./pages/OrderDetails";
import MapTracking from "./pages/MapTracking";
import CancelOrder from "./pages/CancelOrder";
import AddressPage from "./pages/AddressPage";
import SubscriptionsPage from "./pages/SubscriptionsPage";
import HelpPage from "./pages/HelpPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminOrders from "./pages/AdminOrders";
import AdminProducts from "./pages/AdminProducts";
import AdminCustomers from "./pages/AdminCustomers";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminCategories from "./pages/AdminCategories";
import AdminSettings from "./pages/AdminSettings";
import AdminEditProfile from "./pages/AdminEditProfile";
import AdminManagers from "./pages/AdminManagers";
import AdminReports from "./pages/AdminReports";
import AdminSubscriptionUpdates from "./pages/AdminSubscriptionUpdates";
import ManagerDashboard from "./pages/ManagerDashboard";

import ManagerOrders from "./pages/ManagerOrders";
import ManagerProducts from "./pages/ManagerProducts";
import ManagerAnalytics from "./pages/ManagerAnalytics";
import ManagerSettings from "./pages/ManagerSettings";
import ManagerDeliveries from "./pages/ManagerDeliveries";
import ManagerDeliveryDetails from "./pages/ManagerDeliveryDetails";
import ManagerSupport from "./pages/ManagerSupport";
import ManagerSupportDetails from "./pages/ManagerSupportDetails";
import ManagerCustomers from "./pages/ManagerCustomers";
import ManagerProfile from "./pages/ManagerProfile";
import ManagerSchedule from "./pages/ManagerSchedule";
import ManagerSubscriptionUpdates from "./pages/ManagerSubscriptionUpdates";
import TrackOrder from "./pages/TrackOrder";
import FooterInfoPage from "./pages/FooterInfoPage";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/boxes" element={<Boxes />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/reviews" element={<Reviews />} />
      
<Route path="/user" element={<UserPage />} />


<Route path="/signin" element={<Signin />} />
<Route path="/signup" element={<Signup />} />
<Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password" element={<ResetPassword />} />
<Route path="/terms" element={<TermsPage />} />
    <Route path="/products" element={<Products />} />
    <Route path="/google-user" element={<GoogleUser />} />
    <Route path="/products" element={<Products />} />
<Route path="/products/:category" element={<Products />} />
<Route path="/product-details" element={<ProductDetails />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/wishlist" element={<Wishlist />} />
   <Route path="/checkout" element={<Checkout />} />
    <Route path="/payment" element={<Payment />} />
    <Route path="/placeorder" element={<PlaceOrder />} />
    <Route path="/OrderSuccess" element={<OrderSuccess />} />
<Route
  path="/subscription-schedule"
  element={<SubscriptionSchedule />}
/>
<Route
  path="/subscription-details"
  element={
    <ProtectedRoute role="USER">
      <SubscriptionDetails />
    </ProtectedRoute>
  }
/>
   <Route
  path="/cancel-subscription"
  element={<CancelSubscription />}
/>

<Route
  path="/subscription-cancelled"
  element={<SubscriptionCancelled />}
/>
    <Route
  path="/change-delivery-date"
  element={<ChangeDeliveryDate />}
/>

<Route
  path="/skip-delivery"
  element={<SkipDelivery />}
/>

<Route
  path="/pause-subscription"
  element={<PauseSubscription />}
/>
  <Route
  path="/userprofile"
  element={
    <ProtectedRoute role="USER">
      <UserProfile />
    </ProtectedRoute>
  }
/>
  <Route
  path="/orders"
  element={
    <ProtectedRoute role="USER">
      <OrdersPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/order-details"
  element={
    <ProtectedRoute role="USER">
      <OrderDetails />
    </ProtectedRoute>
  }
/>
<Route
  path="/map-tracking"
  element={
    <ProtectedRoute role="USER">
      <MapTracking />
    </ProtectedRoute>
  }
/>
<Route
  path="/cancel-order"
  element={
    <ProtectedRoute role="USER">
      <CancelOrder />
    </ProtectedRoute>
  }
/>
  <Route
  path="/addresses"
  element={<AddressPage />}
/>  
 <Route
  path="/subscriptions"
  element={
    <ProtectedRoute role="USER">
      <SubscriptionsPage />
    </ProtectedRoute>
  }/> 
    <Route
  path="/help"
  element={<HelpPage />}
/>
   <Route
  path="/admin"
  element={
    <ProtectedRoute role="ADMIN">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/product/:id"
  element={<ProductDetails />}
/>

<Route path="/admin-orders" element={<AdminOrders />} />
<Route path="/admin-products" element={<AdminProducts />} />
<Route path="/admin-customers" element={<AdminCustomers />} />
<Route path="/admin-analytics" element={<AdminAnalytics />} />
<Route path="/admin-categories" element={<AdminCategories />} />

<Route path="/admin-settings" element={<AdminSettings />} />
<Route path="/admin-edit-profile" element={<AdminEditProfile />} />
<Route path="/admin-managers" element={<AdminManagers />} />
<Route path="/admin-subscription-updates" element={<AdminSubscriptionUpdates />} />
<Route path="/admin-reports" element={<AdminReports />} />
  <Route
  path="/manager"
  element={
    <ProtectedRoute role="MANAGER">
      <ManagerDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/manager-orders"
  element={
    <ProtectedRoute role="MANAGER">
      <ManagerOrders />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager-products"
  element={<ManagerProducts />}
/>

<Route path="/manager-deliveries" element={<ProtectedRoute role="MANAGER"><ManagerDeliveries /></ProtectedRoute>} />
<Route path="/manager-deliveries/:orderId" element={<ProtectedRoute role="MANAGER"><ManagerDeliveryDetails /></ProtectedRoute>} />
<Route path="/manager-support" element={<ProtectedRoute role="MANAGER"><ManagerSupport /></ProtectedRoute>} />
<Route path="/manager-support/:ticketId" element={<ProtectedRoute role="MANAGER"><ManagerSupportDetails /></ProtectedRoute>} />
<Route path="/manager-customers" element={<ProtectedRoute role="MANAGER"><ManagerCustomers /></ProtectedRoute>} />
<Route path="/manager-schedule" element={<ProtectedRoute role="MANAGER"><ManagerSchedule /></ProtectedRoute>} />
<Route path="/manager-subscription-updates" element={<ProtectedRoute role="MANAGER"><ManagerSubscriptionUpdates /></ProtectedRoute>} />
<Route path="/manager-profile" element={<ProtectedRoute role="MANAGER"><ManagerProfile /></ProtectedRoute>} />

<Route
  path="/manager-analytics"
  element={<ManagerAnalytics />}
/>

<Route
  path="/manager-settings"
  element={<ManagerSettings />}
/>
    <Route
  path="/trackorder"
  element={<TrackOrder />}
/>
<Route path="/info/:page" element={<FooterInfoPage />} />
    </Routes>
  );
}

export default App;
