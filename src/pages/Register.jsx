import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration Successful!");
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={handleRegister}
        style={{
          width: "420px",
          padding: "35px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(12px)",
          border: "1px solid gold",
          boxShadow: "0 0 20px rgba(255,215,0,0.5)",
          color: "gold",
          textAlign: "center",
        }}
      >
        <h2>📝 Register</h2>

        <input placeholder="Full Name" required style={inputStyle} />
        <input placeholder="Email" required style={inputStyle} />
        <input placeholder="Username" required style={inputStyle} />
        <input type="password" placeholder="Password" required style={inputStyle} />

        <button style={btnStyle}>Register</button>

        <p style={{ marginTop: 20 }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            style={{ cursor: "pointer", fontWeight: "bold" }}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "8px",
  border: "1px solid gold",
  background: "rgba(0,0,0,0.6)",
  color: "gold",
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "20px",
  background: "gold",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
};

export default Register;