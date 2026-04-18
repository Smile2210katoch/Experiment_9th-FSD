import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSignInAlt, FaUserCircle } from "react-icons/fa";

function Login() {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const login = () => {
    if (!username) {
      alert("Please enter username");
      return;
    }

    setLoading(true);

    // simulate loading (real app feel)
    setTimeout(() => {
      const role = username.toLowerCase().includes("admin")
        ? "ADMIN"
        : "USER";

      sessionStorage.setItem("user", username);
      sessionStorage.setItem("role", role);

      setLoading(false);

      if (role === "ADMIN") navigate("/admin");
      else navigate("/user");
    }, 1200);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div className="card p-4 shadow" style={{ width: "350px", borderRadius: "15px" }}>

        <div className="text-center mb-3">
          <FaUserCircle size={40} className="text-primary mb-2" />
          <h3>RBAC Login</h3>
        </div>

        <input
          className="form-control mb-3"
          placeholder="Enter Username (admin/user)"
          onChange={(e) => setUsername(e.target.value)}
        />

        <button
          className="btn btn-primary w-100 d-flex justify-content-center align-items-center"
          onClick={login}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2"></span>
              Logging in...
            </>
          ) : (
            <>
              <FaSignInAlt className="me-2" />
              Login
            </>
          )}
        </button>

        <p className="text-muted text-center mt-3" style={{ fontSize: "13px" }}>
          Use "admin" for Admin access or any other name for User
        </p>

      </div>
    </div>
  );
}

export default Login;