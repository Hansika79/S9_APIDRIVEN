import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const NetBanking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalAmount } = location.state || {};

  const [selectedBank, setSelectedBank] = useState("");

  const banks = [
    "State Bank of India",
    "HDFC Bank",
    "ICICI Bank",
    "Axis Bank",
    "Punjab National Bank",
    "Bank of Baroda",
    "Canara Bank",
    "Kotak Mahindra Bank"
  ];

 const handleProceed = () => {
  if (!selectedBank) {
    alert("Please select a bank");
    return;
  }

  navigate("/bank-details", {
    state: { selectedBank, totalAmount }
  });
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
          width: "500px",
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
          🌐 Net Banking
        </h2>

        <h3 style={{ textAlign: "center", marginBottom: "25px" }}>
          Total: ₹{totalAmount?.toFixed(2)}
        </h3>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px"
          }}
        >
          {banks.map((bank, index) => (
            <label key={index} style={{ cursor: "pointer" }}>
              <input
                type="radio"
                name="bank"
                value={bank}
                onChange={(e) => setSelectedBank(e.target.value)}
              />{" "}
              {bank}
            </label>
          ))}
        </div>

        <button
          onClick={handleProceed}
          style={{
            marginTop: "30px",
            width: "100%",
            padding: "14px",
            background: "black",
            color: "gold",
            border: "1px solid gold",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "all 0.3s ease"
          }}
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
          🚀 Proceed to Bank
        </button>
      </div>
    </div>
  );
};

export default NetBanking;