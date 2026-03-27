import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Checkout.css";

const Address = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    pincode: "",
    building: "",
    area: "",
    city: "",
    state: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleConfirm = () => {
    if (!form.name || !form.phone || !form.city) {
      alert("Fill required fields");
      return;
    }

    navigate("/payment", { state: form });
  };

  return (
    <div className="checkout-container">
      <h2>Delivery Address</h2>

      <div className="address-form">
        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="phone" placeholder="Mobile Number" onChange={handleChange} />
        <input name="pincode" placeholder="Pincode" onChange={handleChange} />
        <input name="building" placeholder="House No / Building" onChange={handleChange} />
        <input name="area" placeholder="Area / Street" onChange={handleChange} />
        <input name="city" placeholder="City" onChange={handleChange} />

        <select name="state" onChange={handleChange}>
          <option>Select State</option>
          <option>Andhra Pradesh</option>
          <option>Telangana</option>
          <option>Tamil Nadu</option>
          <option>Karnataka</option>
        </select>
      </div>

      <button className="place-order-btn" onClick={handleConfirm}>
        Confirm Details
      </button>
    </div>
  );
};

export default Address;