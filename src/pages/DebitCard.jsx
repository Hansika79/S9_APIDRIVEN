import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const DebitCard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalAmount } = location.state || {};

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: ""
  });

  const handleChange = (e) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
  if (!card.number || !card.name || !card.expiry || !card.cvv) {
    alert("Please fill all debit card details");
    return;
  }

  // ✅ Direct navigation
  navigate("/order-success");
};
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "black"
      }}
    >
      <div
        style={{
          width: "450px",
          padding: "40px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(15px)",
          border: "1px solid gold",
          borderRadius: "20px",
          boxShadow: "0 0 25px rgba(255,215,0,0.4)",
          color: "gold"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
          🏦 Debit Card Payment
        </h2>

        <h3 style={{ textAlign: "center", marginBottom: "25px" }}>
          Total: ₹{totalAmount?.toFixed(2)}
        </h3>

        <input
          type="text"
          name="number"
          placeholder="Card Number"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="name"
          placeholder="Card Holder Name"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="expiry"
          placeholder="MM/YY"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          name="cvv"
          placeholder="CVV"
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={handlePayment}
          style={btnStyle}
          onMouseEnter={(e) => {
            e.target.style.background = "gold";
            e.target.style.color = "black";
            e.target.style.boxShadow =
              "0 6px 20px rgba(255,215,0,0.5)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "black";
            e.target.style.color = "gold";
            e.target.style.boxShadow = "none";
          }}
        >
          🚀 Pay Now
        </button>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid gold",
  background: "black",
  color: "gold"
};

const btnStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "10px",
  background: "black",
  color: "gold",
  border: "1px solid gold",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "all 0.3s ease"
};

export default DebitCard;