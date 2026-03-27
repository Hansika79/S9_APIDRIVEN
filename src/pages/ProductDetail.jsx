import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  // Cart Message
  const handleCart = () => {
    addToCart(product);
    setMessage("🛒 Added to Cart successfully!");
    setTimeout(() => setMessage(""), 2000);
  };

  // Wishlist Message (NO ALERT NOW)
  const handleWishlist = () => {
    addToWishlist(product);
    setMessage("❤️ Added to Wishlist successfully!");
    setTimeout(() => setMessage(""), 2000);
  };

  if (!product)
    return <h2 style={{ color: "gold", padding: "40px" }}>Loading...</h2>;

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "50px" }}>
      <div
        style={{
          display: "flex",
          gap: "40px",
          padding: "40px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(12px)",
          border: "1px solid gold",
          maxWidth: "900px",
          color: "gold"
        }}
      >
        <img
          src={product.image}
          alt=""
          style={{ width: "260px", objectFit: "contain" }}
        />

        <div>
          <h2>{product.title}</h2>
          <p style={{ lineHeight: "1.6" }}>{product.description}</p>

          <h3>₹ {product.price}</h3>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "15px" }}>
            <button onClick={handleCart} style={btnStyle}>
              🛒 Add to Cart
            </button>

            <button onClick={handleWishlist} style={btnStyle}>
              ❤️ Wishlist
            </button>
          </div>

          {/* SUCCESS MESSAGE */}
          {message && (
            <div
              style={{
                marginTop: "15px",
                padding: "10px",
                borderRadius: "8px",
                background: "rgba(0,255,0,0.1)",
                border: "1px solid lime",
                color: "lime",
                fontWeight: "bold"
              }}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const btnStyle = {
  padding: "8px 18px",
  border: "1px solid gold",
  background: "transparent",
  color: "gold",
  cursor: "pointer",
  borderRadius: "6px"
};

export default ProductDetail;