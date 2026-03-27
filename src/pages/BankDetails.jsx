import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const BankDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedBank, totalAmount } = location.state || {};

  const [details, setDetails] = useState({
    userId: "",
    password: ""
  });

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (!details.userId || !details.password) {
      alert("Please enter bank credentials");
      return;
    }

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
          color: "gold",
          textAlign: "center"
        }}
      >
        <h2>🏦 {selectedBank}</h2>
        <h3 style={{ marginBottom: "25px" }}>
          Amount: ₹{totalAmount?.toFixed(2)}
        </h3>

        <input
          type="text"
          name="userId"
          placeholder="Customer ID / User ID"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={handleLogin}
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
          🔐 Login & Pay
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

export default BankDetails;