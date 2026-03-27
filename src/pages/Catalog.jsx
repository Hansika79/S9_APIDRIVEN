import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";

const Catalog = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ NEW: price filter inputs
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search);
  const category = query.get("category");

  useEffect(() => {
    setLoading(true);

    const url = category
      ? `https://fakestoreapi.com/products/category/${category}`
      : `https://fakestoreapi.com/products`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [category]);

  // 🔍 Search Filter
  let filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // 💰 Price Range Filter (enter min/max)
  filtered = filtered.filter((p) => {
    const price = Number(p.price) || 0;
    const min = minPrice === "" ? 0 : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);
    return price >= min && price <= max;
  });

  // 🔽 Sort Logic
  if (sortOption === "ratingHigh") {
    filtered = [...filtered].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
  }

  if (sortOption === "ratingLow") {
    filtered = [...filtered].sort((a, b) => (a.rating?.rate || 0) - (b.rating?.rate || 0));
  }

  if (sortOption === "priceLow") {
    filtered = [...filtered].sort((a, b) => (a.price || 0) - (b.price || 0));
  }

  if (sortOption === "priceHigh") {
    filtered = [...filtered].sort((a, b) => (b.price || 0) - (a.price || 0));
  }

  if (loading)
    return (
      <h3 style={{ padding: 40, textAlign: "center", color: "gold" }}>
        🔄 Loading products...
      </h3>
    );

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "gold", textAlign: "center" }}>
        {category ? `Category: ${category}` : "All Products"}
      </h2>

      {/* SEARCH + PRICE + SORT ROW */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        <SearchBar searchTerm={search} setSearchTerm={setSearch} />

        {/* ✅ NEW: Min Price */}
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid gold",
            background: "black",
            color: "gold",
            width: "120px",
            outline: "none",
          }}
        />

        {/* ✅ NEW: Max Price */}
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid gold",
            background: "black",
            color: "gold",
            width: "120px",
            outline: "none",
          }}
        />

        {/* ✅ Sort options updated */}
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid gold",
            background: "black",
            color: "gold",
            cursor: "pointer",
            outline: "none",
          }}
        >
          <option value="">Sort By</option>
          <option value="ratingHigh">⭐ Rating (High → Low)</option>
          <option value="ratingLow">⭐ Rating (Low → High)</option>
          <option value="priceLow">💰 Price (Low → High)</option>
          <option value="priceHigh">💰 Price (High → Low)</option>
        </select>

        {/* ✅ Optional: Clear filters button */}
        <button
          onClick={() => {
            setSearch("");
            setSortOption("");
            setMinPrice("");
            setMaxPrice("");
          }}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid gold",
            background: "gold",
            color: "black",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Clear
        </button>
      </div>

      <ProductList products={filtered} />

      {category && (
        <div style={{ textAlign: "center" }}>
          <button
            onClick={() => navigate("/catalog")}
            style={{
              marginTop: "20px",
              padding: "10px 18px",
              background: "gold",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px)";
              e.target.style.boxShadow = "0 6px 18px rgba(255,215,0,0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "none";
              e.target.style.boxShadow = "none";
            }}
          >
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
};

export default Catalog;