import { Link } from "react-router-dom";

import React from "react";

import "./AdminDashboard.css";

function AdminDashboard() {

  const handleLogout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";

  };

  return (

    <div>

      {/* TOP NAVBAR */}
      <nav className="top-navbar">

        <h2>📚 Digital Library</h2>

        <div className="nav-links">

          <Link to="/admin">
            Home
          </Link>

          <Link to="/library">
            Library
          </Link>

          <Link to="/wishlist">
            Wishlist
          </Link>

          <button onClick={handleLogout}>
            Logout
          </button>

        </div>

      </nav>

      {/* SIDEBAR */}
      <div className="sidebar">

        <ul>

          <li>
            Dashboard
          </li>

          <li>

            <Link to="/users">
              User Manager
            </Link>

          </li>

          <li>

            <Link to="/books">
              Book Manager
            </Link>

          </li>

          <li>

            <Link to="/profile">
              My Profile
            </Link>

          </li>

        </ul>

      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        <div className="dashboard-card">

          <h1>
            Welcome 📚
          </h1>

          <p>
            Manage users, books and profiles easily.
          </p>

        </div>

      </div>

    </div>

  );

}

export default AdminDashboard;