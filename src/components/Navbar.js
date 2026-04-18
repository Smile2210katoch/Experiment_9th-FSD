import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();
  const user = sessionStorage.getItem("user");
  const role = sessionStorage.getItem("role");

  const logout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">RBAC System</span>

      <div className="d-flex align-items-center text-white">
        <FaUserCircle size={22} className="me-2" />
        <span className="me-3">
          {user} ({role})
        </span>

        <button className="btn btn-sm btn-outline-light" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;