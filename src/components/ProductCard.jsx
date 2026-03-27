import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const navigate = useNavigate();

  const handleCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleWishlist = () => {
    if (onAddToWishlist) {
      onAddToWishlist(product);
    }
  };

  return (
    <div
      style={{
        background: "black",
        border: "1px solid gold",
        borderRadius: "18px",
        padding: "20px",
        color: "gold",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 0 20px rgba(255,215,0,0.4)";
        e.currentTarget.style.transform = "translateY(-5px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "none";
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "contain",
          marginBottom: "15px",
        }}
      />

      <h4 style={{ fontSize: "16px", minHeight: "50px" }}>
        {product.title}
      </h4>

      <h3 style={{ marginTop: "10px" }}>₹ {product.price}</h3>

      {/* BUTTON ROW */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "15px",
        }}
      >
        <button
          onClick={handleCart}
          style={btnStyle}
        >
          🛒 Add
        </button>

        <button
          onClick={handleWishlist}
          style={btnStyle}
        >
          ❤️
        </button>
      </div>

      {/* View Details Button */}
      <button
        onClick={() => navigate(`/product/${product.id}`)}
        style={{
          ...btnStyle,
          marginTop: "15px",
        }}
      >
        🔎 View Details
      </button>
    </div>
  );
};

const btnStyle = {
  flex: 1,
  padding: "10px",
  background: "black",
  color: "gold",
  border: "1px solid gold",
  cursor: "pointer",
  fontWeight: "500",
  transition: "all 0.3s ease",
};

export default ProductCard;