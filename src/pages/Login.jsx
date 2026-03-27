import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/home");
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
        onSubmit={handleLogin}
        style={{
          width: "400px",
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
        <h2>🔐 Login</h2>

        <input
          placeholder="Username"
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          required
          style={inputStyle}
        />

        <button style={btnStyle}>Login</button>

        <p style={{ marginTop: 20 }}>
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{ cursor: "pointer", color: "gold", fontWeight: "bold" }}
          >
            Register here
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

export default Login;