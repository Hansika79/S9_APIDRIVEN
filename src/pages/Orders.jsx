import { useNavigate } from "react-router-dom";
import { useState } from "react";

const toNumberPrice = (price) => Number(String(price).replace(/[₹,\s]/g, "")) || 0;

const Orders = () => {
  const navigate = useNavigate();
  const [returnOrder, setReturnOrder] = useState(null);

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const submitReturn = (e) => {
    e.preventDefault();
    alert("Return request submitted successfully!");
    setReturnOrder(null);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "black" }}>
      <div style={{
        width: "650px",
        padding: "40px",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid gold",
        boxShadow: "0 0 20px rgba(255,215,0,0.5)",
        color: "gold",
      }}>
        <h2 style={{ textAlign: "center" }}>📦 My Orders</h2>

        {orders.length === 0 ? (
          <p style={{ textAlign: "center", marginTop: 20 }}>No orders yet 😔</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} style={{ border: "1px solid gold", padding: 15, marginTop: 20, borderRadius: 10 }}>
              <p><strong>Order ID:</strong> #{order.id}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Total:</strong> ₹{order.total}</p>
              <p><strong>Address:</strong> {order.address}</p>

              <h4 style={{ marginTop: 10 }}>🛒 Products:</h4>
              {order.items?.map((item, idx) => (
                <div key={idx} style={{ marginTop: 10, padding: 8, border: "1px solid rgba(255,215,0,0.3)", borderRadius: 6 }}>
                  <p><strong>{item.title}</strong></p>
                  <p>Price: ₹{toNumberPrice(item.price)}</p>
                  <p>Qty: {item.quantity || 1}</p>
                </div>
              ))}

              <button
                onClick={() => setReturnOrder(order)}
                style={{ marginTop: 15, padding: "8px 15px", background: "gold", border: "none", borderRadius: 6, cursor: "pointer", fontWeight: "bold" }}
              >
                🔄 Return Product
              </button>
            </div>
          ))
        )}

        {returnOrder && (
          <form onSubmit={submitReturn} style={{ marginTop: 30, padding: 20, border: "1px solid gold", borderRadius: 10 }}>
            <h3>Return Order #{returnOrder.id}</h3>

            <label>Reason for Return:</label>
            <select style={inputStyle} required>
              <option>Wrong Product</option>
              <option>Damaged Product</option>
              <option>Quality Issue</option>
              <option>Size Issue</option>
              <option>Other</option>
            </select>

            <label>Pickup Address:</label>
            <input defaultValue={returnOrder.address} style={inputStyle} required />

            <label>Refund Method:</label>
            <select style={inputStyle} required>
              <option>Original Payment Method</option>
              <option>Bank Transfer</option>
              <option>Wallet Refund</option>
            </select>

            <label>Additional Comments:</label>
            <textarea placeholder="Optional details..." style={{ ...inputStyle, height: 70 }} />

            <button style={btnStyle}>Submit Return</button>
          </form>
        )}

        <button onClick={() => navigate("/profile")} style={{ ...btnStyle, marginTop: 20 }}>
          🔙 Back to Profile
        </button>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid gold",
  background: "rgba(0,0,0,0.6)",
  color: "gold",
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "gold",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer",
};

export default Orders;