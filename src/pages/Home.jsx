import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const username = localStorage.getItem("username");
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then((res) => res.json())
      .then(setCategories);
  }, []);

  return (
    <div style={{ padding: "40px", color: "gold" }}>
      
      {/* Welcome Section */}
      <div
        style={{
          padding: "40px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(12px)",
          border: "1px solid gold",
          textAlign: "center",
          marginBottom: "60px",
          transition: "all 0.3s ease",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            fontWeight: "600",
            letterSpacing: "1px",
            marginBottom: "10px"
          }}
        >
          ✨ Welcome {username}
        </h1>

        <p style={{ fontSize: "18px", opacity: "0.9" }}>
          Explore categories and shop your favourite products.
        </p>
      </div>

      {/* ABOUT SECTION */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "38px",
          marginBottom: "40px",
          letterSpacing: "1px"
        }}
      >
        About Our Shopping Complex
      </h1>

      <div
        style={{
          display: "flex",
          gap: "30px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "70px"
        }}
      >
        {["about1", "about2", "about3"].map((id, index) => (
          <div
            key={id}
            style={{
              ...aboutCard,
              transform: hovered === id ? "translateY(-10px)" : "none",
              boxShadow:
                hovered === id
                  ? "0 10px 30px rgba(255,215,0,0.4)"
                  : "none",
            }}
            onMouseEnter={() => setHovered(id)}
            onMouseLeave={() => setHovered(null)}
          >
            {index === 0 && (
              <>
                <h3>🏬 Who We Are</h3>
                <p>
                  Our shopping platform provides a modern online shopping experience.
                  From daily essentials to premium brands, everything is available
                  conveniently in one place.
                </p>
              </>
            )}

            {index === 1 && (
              <>
                <h3>🛍 What You'll Find</h3>
                <p>
                  Discover fashion, electronics, jewellery, groceries and lifestyle
                  products. We bring a wide range of items with great deals.
                </p>
              </>
            )}

            {index === 2 && (
              <>
                <h3>✨ Why Choose Us</h3>
                <p>
                  Secure payments, fast delivery, quality products, and reliable
                  customer support make shopping easy and enjoyable.
                </p>
              </>
            )}
          </div>
        ))}
      </div>

      {/* CATEGORIES */}
      <h2 style={{ fontSize: "28px", marginBottom: "25px" }}>
        🛍 Categories
      </h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <div
            key={cat}
            style={{
              ...categoryCard,
              transform: hovered === cat ? "translateY(-8px)" : "none",
              boxShadow:
                hovered === cat
                  ? "0 8px 25px rgba(255,215,0,0.4)"
                  : "none",
            }}
            onMouseEnter={() => setHovered(cat)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => navigate(`/catalog?category=${cat}`)}
          >
            <h4>{cat.toUpperCase()}</h4>
          </div>
        ))}
      </div>

      {/* View Catalog Button */}
      <div style={{ textAlign: "center", marginTop: "60px" }}>
        <button
          onClick={() => navigate("/catalog")}
          style={{
            padding: "14px 32px",
            background: "gold",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "16px",
            transition: "0.3s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.boxShadow = "0 6px 20px rgba(255,215,0,0.5)")
          }
          onMouseLeave={(e) =>
            (e.target.style.boxShadow = "none")
          }
        >
          🛒 View Catalog
        </button>
      </div>
    </div>
  );
};

const aboutCard = {
  width: "320px",
  padding: "30px",
  borderRadius: "18px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(12px)",
  border: "1px solid gold",
  textAlign: "center",
  lineHeight: "1.6",
  transition: "all 0.3s ease",
};

const categoryCard = {
  padding: "22px",
  borderRadius: "12px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(10px)",
  border: "1px solid gold",
  cursor: "pointer",
  textAlign: "center",
  minWidth: "180px",
  transition: "all 0.3s ease",
};

export default Home;