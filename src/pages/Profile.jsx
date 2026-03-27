import { useNavigate } from "react-router-dom";

const Profile = () => {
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
          width: "550px",
          padding: "40px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          border: "1px solid gold",
          boxShadow: "0 0 20px rgba(255,215,0,0.5)",
          color: "gold",
        }}
      >
        <h2 style={{ textAlign: "center" }}>👤 My Profile</h2>

        <h3 style={{ marginTop: "20px" }}>📌 User Details</h3>
        <p><strong>Name:</strong> Hansika</p>
        <p><strong>Email:</strong> hansika@gmail.com</p>
        <p><strong>Phone:</strong> 9876543210</p>

        <h3 style={{ marginTop: "25px" }}>📦 Orders Placed</h3>
        <ul>
          <li>Order #1234 - Delivered ✅</li>
          <li>Order #5678 - In Transit 🚚</li>
        </ul>

        <h3 style={{ marginTop: "25px" }}>☎ Helpline</h3>
        <p>Customer Support: 1800-123-4567</p>
        <p>Email: support@shop.com</p>

        <button
          onClick={() => navigate("/catalog")}
          style={{
            marginTop: "25px",
            padding: "10px 20px",
            background: "gold",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            width: "100%",
          }}
        >
          🔙 Back to Catalog
        </button>
        <button
  onClick={() => navigate("/orders")}
  style={{
    marginTop: "15px",
    padding: "10px 20px",
    background: "gold",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    width: "100%",
  }}
>
  📦 My Orders
</button>
      </div>
    </div>
  );
};

export default Profile;