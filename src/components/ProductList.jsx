import { useState } from "react";
import ProductCard from "./ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductList = ({ products }) => {
  const [message, setMessage] = useState("");

  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000);
  };

  if (!products || products.length === 0) {
    return (
      <h2
        style={{
          textAlign: "center",
          color: "gold",
          marginTop: "60px",
          fontSize: "22px",
        }}
      >
        No products found 😕
      </h2>
    );
  }

  return (
    <>
      {/* Toast Message */}
      {message && (
        <div
          style={{
            position: "fixed",
            top: "90px",
            right: "20px",
            background: "black",
            border: "1px solid gold",
            color: "gold",
            padding: "12px 20px",
            borderRadius: "8px",
            fontWeight: "bold",
            boxShadow: "0 0 15px rgba(255,215,0,0.5)",
            zIndex: 999,
          }}
        >
          {message}
        </div>
      )}

      <div
        style={{
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "30px",
          padding: "40px 30px",
        }}
      >
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={() => {
              addToCart(p);                     // 🔥 ACTUAL ADD
              showMessage("🛒 Added to Cart");  // Toast
            }}
            onAddToWishlist={() => {
              addToWishlist(p);                   // 🔥 ACTUAL ADD
              showMessage("❤️ Added to Wishlist"); // Toast
            }}
          />
        ))}
      </div>
    </>
  );
};

export default ProductList;