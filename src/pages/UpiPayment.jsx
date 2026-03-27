import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const UpiPayment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalAmount } = location.state || {};

  const [upiId, setUpiId] = useState("");
  const [showQR, setShowQR] = useState(false);

  const merchantUpi = "merchant123@upi";
  const merchantName = "GoldShop";

  const upiLink = `upi://pay?pa=${merchantUpi}&pn=${merchantName}&am=${totalAmount}&cu=INR`;

  const handlePayWithId = () => {
    if (!upiId.trim()) {
      alert("Please enter UPI ID");
      return;
    }

    // Simulate payment success
    setTimeout(() => {
      navigate("/order-success");
    }, 1500);
  };

  const handleQRPayment = () => {
    // Simulate QR payment success
    setTimeout(() => {
      navigate("/order-success");
    }, 1500);
  };

  return (
    <div style={wrapperStyle}>
      <div style={glassStyle}>
        <h2>📱 UPI Payment</h2>
        <h3>Amount: ₹{totalAmount?.toFixed(2)}</h3>

        {/* OPTION 1 — ENTER UPI ID */}
        <div style={{ marginTop: "25px" }}>
          <h4>Enter UPI ID</h4>
          <input
            type="text"
            placeholder="example@upi"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            style={inputStyle}
          />

          <button style={btnStyle} onClick={handlePayWithId}>
            🚀 Pay Now
          </button>
        </div>

        {/* OPTION 2 — GENERATE QR */}
        <div style={{ marginTop: "30px" }}>
          <h4>Or Scan QR Code</h4>

          {!showQR ? (
            <button
              style={btnStyle}
              onClick={() => setShowQR(true)}
            >
              Generate QR Code
            </button>
          ) : (
            <>
              <div style={{ marginTop: "15px" }}>
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
                    upiLink
                  )}`}
                  alt="UPI QR"
                  style={{
                    background: "white",
                    padding: "10px",
                    borderRadius: "10px"
                  }}
                />
              </div>

              <button
                style={{ ...btnStyle, marginTop: "15px" }}
                onClick={handleQRPayment}
              >
                ✅ I Have Paid
              </button>
            </>
          )}
        </div>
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
  width: "450px",
  padding: "40px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(15px)",
  border: "1px solid gold",
  borderRadius: "20px",
  boxShadow: "0 0 25px rgba(255,215,0,0.4)",
  color: "gold",
  textAlign: "center"
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "1px solid gold",
  background: "black",
  color: "gold"
};

const btnStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "15px",
  background: "black",
  color: "gold",
  border: "1px solid gold",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "all 0.3s ease"
};

export default UpiPayment;