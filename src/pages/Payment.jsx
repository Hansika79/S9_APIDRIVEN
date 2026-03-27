import { useCart } from "../context/CartContext";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const toNumberPrice = (price) => {
  // handles: 55.99, "55.99", "₹55.99"
  return Number(String(price).replace(/[₹,\s]/g, "")) || 0;
};

const Payment = () => {
  const { cartItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const address = location.state;

  const [payment, setPayment] = useState("cod");
  const [upiId, setUpiId] = useState("");

  const totalAmount = (cartItems || []).reduce(
    (total, item) =>
      total + toNumberPrice(item.price) * Number(item.quantity || 1),
    0
  );

  // ✅ SAVE ORDER FUNCTION
  const saveOrderToLocalStorage = () => {
    const items = cartItems || [];

    if (items.length === 0) {
      alert("Cart is empty!");
      navigate("/cart");
      return false;
    }

    // Make a clean address string for Orders page
    const addressText = address
      ? `${address.name}, ${address.building}, ${address.area}, ${address.city}, ${address.state} - ${address.pincode}`
      : localStorage.getItem("address") || "Not Provided";

    const newOrder = {
      id: Date.now(),
      items: items,
      total: totalAmount.toFixed(2),
      status: "Placed 🟢",
      address: addressText,
      paymentMethod: payment,
      createdAt: new Date().toISOString(),
    };

    const oldOrders = JSON.parse(localStorage.getItem("orders")) || [];
    oldOrders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(oldOrders));

    return true;
  };

  const handleOrder = () => {
    // 🔸 If you want UPI ID validation, keep this:
    if (payment === "upi" && !upiId.trim()) {
      alert("Please enter UPI ID");
      return;
    }

    // ✅ If you go to separate payment pages (credit/debit/netbanking/upi page),
    // pass the data; those pages should also save order after successful payment.
    if (payment === "credit") {
      navigate("/credit-card", { state: { totalAmount, address } });
      return;
    }
    if (payment === "debit") {
      navigate("/debit-card", { state: { totalAmount, address } });
      return;
    }
    if (payment === "netbanking") {
      navigate("/net-banking", { state: { totalAmount, address } });
      return;
    }
    if (payment === "upi") {
      // if you have separate UPI page
      navigate("/upi-payment", { state: { totalAmount, address, upiId } });
      return;
    }

    // ✅ COD / Wallet / EMI -> Save order now
    const ok = saveOrderToLocalStorage();
    if (!ok) return;

    // optional: clear cart storage if you used it
    localStorage.removeItem("cart");

    navigate("/order-success");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "black",
      }}
    >
      <div
        style={{
          width: "540px",
          padding: "40px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(12px)",
          border: "1px solid gold",
          boxShadow: "0 0 25px rgba(255,215,0,0.5)",
          color: "gold",
          textAlign: "center",
        }}
      >
        <h2>💳 Payment</h2>

        <h3>Total Amount: ₹{totalAmount.toFixed(2)}</h3>

        <h4 style={{ marginTop: "20px" }}>📍 Deliver To:</h4>
        <p style={{ lineHeight: "1.6", marginBottom: "25px" }}>
          {address?.name}, {address?.building}, {address?.area} <br />
          {address?.city}, {address?.state} - {address?.pincode}
        </p>

        <h4>💰 Select Payment Method</h4>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginTop: "20px",
            textAlign: "left",
            fontSize: "16px",
          }}
        >
          {[
            { value: "cod", label: "💵 Cash on Delivery" },
            { value: "credit", label: "💳 Credit Card" },
            { value: "debit", label: "🏦 Debit Card" },
            { value: "upi", label: "📱 UPI (Google Pay / PhonePe / Paytm)" },
            { value: "netbanking", label: "🌐 Net Banking" },
            { value: "wallet", label: "👛 Wallet" },
            { value: "emi", label: "🗓 EMI Option" },
          ].map((method) => (
            <label key={method.value} style={{ cursor: "pointer" }}>
              <input
                type="radio"
                value={method.value}
                checked={payment === method.value}
                onChange={(e) => setPayment(e.target.value)}
              />{" "}
              {method.label}
            </label>
          ))}
        </div>

        {/* ✅ UPI input (you had empty div, now fixed) */}
        {payment === "upi" && (
          <div style={{ marginTop: "20px", textAlign: "left" }}>
            <label>Enter UPI ID:</label>
            <input
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="example@upi"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "10px",
                borderRadius: "8px",
                border: "1px solid gold",
                background: "rgba(0,0,0,0.6)",
                color: "gold",
                outline: "none",
              }}
            />
          </div>
        )}

        <button
          onClick={handleOrder}
          style={{
            marginTop: "30px",
            padding: "14px",
            width: "100%",
            background: "gold",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow =
              "0 6px 20px rgba(255,215,0,0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "none";
          }}
        >
          🚀 Place Order
        </button>
      </div>
    </div>
  );
};

export default Payment;