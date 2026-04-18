import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { FaUserShield, FaDatabase } from "react-icons/fa";

function AdminDashboard() {
  const role = sessionStorage.getItem("role");
  const user = sessionStorage.getItem("user");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const logout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  const fetchAdmin = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Admin Data Loaded (Demo Mode)");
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
            <FaUserShield className="me-2 text-danger" />
            Admin Dashboard
          </h2>
        </div>

        {/* Card */}
        <div className="card p-4 shadow" style={{ borderRadius: "15px" }}>

          <h5>
            Welcome, <b>{user}</b>
          </h5>

          <p>
            Role:
            <span className="badge bg-danger ms-2">{role}</span>
          </p>

          <hr />

          <button
            className="btn btn-danger d-flex align-items-center justify-content-center"
            onClick={fetchAdmin}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Loading...
              </>
            ) : (
              <>
                <FaDatabase className="me-2" />
                Access Admin Data
              </>
            )}
          </button>

          <p className="mt-3 text-muted">
            ✔ Full system access granted <br />
            ✔ Can manage users and data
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

export default AdminDashboard;