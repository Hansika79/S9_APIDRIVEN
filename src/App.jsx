import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Catalog from "./pages/Catalog";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import Navbar from "./components/Navbar";
import Checkout from "./pages/Checkout";
import Address from "./pages/Address";
import Payment from "./pages/Payment";
import OrderSuccess from "./pages/OrderSuccess";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Home from "./pages/Home";
import Wishlist from "./pages/Wishlist";
import CreditCard from "./pages/CreditCard";
import DebitCard from "./pages/DebitCard";
import NetBanking from "./pages/NetBanking";
import BankDetails from "./pages/BankDetails";
import UpiPayment from "./pages/UpiPayment";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Home */}
      <Route
        path="/home"
        element={
          <>
            <Navbar />
            <Home />
          </>
        }
      />

      {/* Catalog */}
      <Route
        path="/catalog"
        element={
          <>
            <Navbar />
            <Catalog />
          </>
        }
      />

      {/* Cart */}
      <Route
        path="/cart"
        element={
          <>
            <Navbar />
            <Cart />
          </>
        }
      />

      {/* Wishlist */}
      <Route
        path="/wishlist"
        element={
          <>
            <Navbar />
            <Wishlist />
          </>
        }
      />

      {/* Product Details */}
      <Route
        path="/product/:id"
        element={
          <>
            <Navbar />
            <ProductDetail />
          </>
        }
      />

      {/* Checkout Flow */}
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/address" element={<Address />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/order-success" element={<OrderSuccess />} />

      {/* Profile & Orders */}
      <Route
        path="/profile"
        element={
          <>
            <Navbar />
            <Profile />
          </>
        }
      />

      <Route
        path="/orders"
        element={
          <>
            <Navbar />
            <Orders />
          </>
        }
      />

      {/* Default fallback */}
      <Route path="*" element={<Navigate to="/login" />} />
      <Route path="/credit-card" element={<CreditCard />} />
<Route path="/debit-card" element={<DebitCard />} />
<Route path="/net-banking" element={<NetBanking />} />
<Route path="/bank-details" element={<BankDetails />} />
<Route path="/upi-payment" element={<UpiPayment />} />
    </Routes>
  );
}

export default App;