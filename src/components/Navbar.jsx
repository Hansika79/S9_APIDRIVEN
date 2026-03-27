import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const handleLogout = () => {
    navigate("/login");
  };

  const linkStyle = {
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 50px",
        background: "#000",
        borderBottom: "1px solid gold",
        color: "gold",
        boxShadow: "0 4px 15px rgba(255,215,0,0.15)"
      }}
    >
      {/* Logo */}
      <h2
        style={{
          cursor: "pointer",
          letterSpacing: "1px",
          transition: "0.3s ease"
        }}
        onClick={() => navigate("/home")}
        onMouseEnter={(e) => {
          e.target.style.textShadow = "0 0 10px gold";
        }}
        onMouseLeave={(e) => {
          e.target.style.textShadow = "none";
        }}
      >
        🛍 Shop
      </h2>

      {/* Navigation Links */}
      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
          fontSize: "16px"
        }}
      >
        <span
          style={linkStyle}
          onClick={() => navigate("/home")}
          onMouseEnter={(e) => {
            e.target.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "gold";
          }}
        >
          🏠 Home
        </span>

        <span
          style={linkStyle}
          onClick={() => navigate("/catalog")}
          onMouseEnter={(e) => {
            e.target.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "gold";
          }}
        >
          📦 Catalog
        </span>

        <span
          style={linkStyle}
          onClick={() => navigate("/wishlist")}
          onMouseEnter={(e) => {
            e.target.style.color = "#ff4d6d";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "gold";
          }}
        >
          ❤️ ({wishlistItems.length})
        </span>

        <span
          style={linkStyle}
          onClick={() => navigate("/cart")}
          onMouseEnter={(e) => {
            e.target.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "gold";
          }}
        >
          🛒 Cart ({cartItems.length})
        </span>

        <span
          style={{
            cursor: "pointer",
            fontSize: "20px",
            transition: "0.3s ease"
          }}
          onClick={() => navigate("/profile")}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
          }}
        >
          👤
        </span>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          style={{
            background: "transparent",
            border: "1px solid gold",
            color: "gold",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "gold";
            e.target.style.color = "black";
            e.target.style.boxShadow = "0 0 10px gold";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "gold";
            e.target.style.boxShadow = "none";
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;2