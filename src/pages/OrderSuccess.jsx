import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "450px",
          padding: "40px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          border: "1px solid gold",
          boxShadow: "0 0 20px rgba(255,215,0,0.5)",
          color: "gold",
          textAlign: "center",
        }}
      >
        <h2>✅ Order Placed Successfully</h2>

        <p style={{ marginTop: 15 }}>
          Thank you for shopping with us!
        </p>

        <button
          onClick={() => navigate("/catalog")}
          style={{
            marginTop: 25,
            padding: "12px 20px",
            background: "gold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;