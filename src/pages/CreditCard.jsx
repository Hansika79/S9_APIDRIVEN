import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CreditCard = () => {
  const navigate = useNavigate();
  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: ""
  });

  const handleChange = (e) =>
    setCard({ ...card, [e.target.name]: e.target.value });

const handleSubmit = () => {
  if (!card.number || !card.name || !card.expiry || !card.cvv) {
    alert("Please fill all card details");
    return;
  }

  // ✅ Directly navigate instead of alert
  navigate("/order-success");
};

  return (
    <div style={wrapperStyle}>
      <div style={glassStyle}>
        <h2 style={titleStyle}>💳 Credit Card Payment</h2>

        <input name="number" placeholder="Card Number"
          onChange={handleChange} style={inputStyle} />

        <input name="name" placeholder="Card Holder Name"
          onChange={handleChange} style={inputStyle} />

        <input name="expiry" placeholder="MM/YY"
          onChange={handleChange} style={inputStyle} />

        <input name="cvv" placeholder="CVV"
          onChange={handleChange} style={inputStyle} />

        <button style={btnStyle} onClick={handleSubmit}>
          🚀 Pay Now
        </button>
      </div>
    </div>
  );
};

const wrapperStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "black"
};

const glassStyle = {
  width: "420px",
  padding: "40px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(15px)",
  border: "1px solid gold",
  borderRadius: "20px",
  color: "gold",
  boxShadow: "0 0 25px rgba(255,215,0,0.4)"
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "25px"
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
  background: "gold",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer"
};

export default CreditCard;