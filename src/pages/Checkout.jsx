import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Checkout = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    pincode: "",
    building: "",
    area: "",
    city: "",
    state: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleConfirm = () => {
    if (!form.name || !form.phone || !form.city) {
      alert("Please fill required fields");
      return;
    }

    const fullAddress = `${form.name}, ${form.phone}, ${form.building}, ${form.area}, ${form.city}, ${form.state} - ${form.pincode}`;
    localStorage.setItem("address", fullAddress);

    // go to payment
    navigate("/payment");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #000000, #111111)",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "650px",
          padding: "40px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(15px)",
          border: "1px solid gold",
          borderRadius: "20px",
          boxShadow: "0 0 25px rgba(255,215,0,0.3)",
          color: "gold",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "10px", fontSize: "28px" }}>
          Checkout
        </h2>

        <h3 style={{ marginBottom: "25px", fontSize: "20px" }}>
          Delivery Address
        </h3>

        <div style={{ display: "grid", gap: "18px" }}>
          {[
            { name: "name", placeholder: "Full Name" },
            { name: "phone", placeholder: "Mobile Number" },
            { name: "pincode", placeholder: "Pincode" },
            { name: "building", placeholder: "House No / Building" },
            { name: "area", placeholder: "Area / Street" },
            { name: "city", placeholder: "City" },
          ].map((field) => (
            <input
              key={field.name}
              name={field.name}
              placeholder={field.placeholder}
              onChange={handleChange}
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid gold",
                background: "rgba(0,0,0,0.6)",
                color: "gold",
                outline: "none",
              }}
            />
          ))}

          <select
            name="state"
            onChange={handleChange}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid gold",
              background: "rgba(0,0,0,0.6)",
              color: "gold",
            }}
          >
            <option value="">Select State</option>
            <option>Andhra Pradesh</option>
            <option>Telangana</option>
            <option>Tamil Nadu</option>
            <option>Karnataka</option>
            <option>Maharashtra</option>
          </select>
        </div>

        <button
          onClick={handleConfirm}
          style={{
            display: "block",
            margin: "35px auto 0 auto",
            padding: "14px 40px",
            minWidth: "220px",
            background: "black",
            color: "gold",
            border: "1px solid gold",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "gold";
            e.target.style.color = "black";
            e.target.style.boxShadow = "0 6px 20px rgba(255,215,0,0.5)";
            e.target.style.transform = "translateY(-3px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "black";
            e.target.style.color = "gold";
            e.target.style.boxShadow = "none";
            e.target.style.transform = "none";
          }}
        >
          Confirm Details
        </button>
      </div>
    </div>
  );
};

export default Checkout;