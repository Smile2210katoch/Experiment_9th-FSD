import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { FaUser, FaIdCard } from "react-icons/fa";

function UserDashboard() {
  const role = sessionStorage.getItem("role");
  const user = sessionStorage.getItem("user");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const logout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  const fetchData = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("User Profile Data Loaded (Demo Mode)");
    }, 1500);
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      <div className="container mt-5">

        {/* Header */}
        <div className="mb-4 text-center">
          <h2 className="fw-bold">
            <FaUser className="me-2 text-success" />
            User Dashboard
          </h2>
        </div>

        {/* Card */}
        <div className="card p-4 shadow" style={{ borderRadius: "15px" }}>

          <h5>
            Welcome, <b>{user}</b>
          </h5>

          <p>
            Role:
            <span className="badge bg-success ms-2">{role}</span>
          </p>

          <hr />

          <button
            className="btn btn-success d-flex align-items-center justify-content-center"
            onClick={fetchData}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Loading...
              </>
            ) : (
              <>
                <FaIdCard className="me-2" />
                Get Profile
              </>
            )}
          </button>

          <p className="mt-3 text-muted">
            ✔ You can access user resources only <br />
            ❌ Admin features are restricted
          </p>

        </div>

        {/* Footer Logout */}
        <div className="text-center mt-4">
          <button className="btn btn-outline-danger" onClick={logout}>
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default UserDashboard;