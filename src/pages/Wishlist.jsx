import { useWishlist } from "../context/WishlistContext";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  if (wishlistItems.length === 0)
    return <h2 style={{ padding: 40 }}>Wishlist empty ❤️</h2>;

  return (
    <div style={{ padding: "40px", color: "gold" }}>
      <h2>❤️ My Wishlist</h2>

      {wishlistItems.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gold",
            padding: "20px",
            margin: "15px 0",
            borderRadius: "10px"
          }}
        >
          <h4>{item.title}</h4>
          <p>₹{item.price}</p>

          <button
            onClick={() => removeFromWishlist(item.id)}
            style={{
              background: "gold",
              border: "none",
              padding: "6px 14px",
              cursor: "pointer",
              borderRadius: "6px"
            }}
          >
            Remove ❌
          </button>
        </div>
      ))}
    </div>
  );
};

export default Wishlist;