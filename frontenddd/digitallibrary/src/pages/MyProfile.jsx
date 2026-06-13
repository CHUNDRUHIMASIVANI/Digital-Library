import React from "react";

import { Link } from "react-router-dom";

import "./AdminDashboard.css";

function MyProfile() {

  return (

    <div>

      {/* NAVBAR */}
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

        </div>

      </nav>

      {/* SIDEBAR */}
      <div className="sidebar">

        <ul>

          <li>Dashboard</li>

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
            My Profile 👤
          </h1>

          <br />

          <h3>
            Name: Admin
          </h3>

          <h3>
            Email: admin@gmail.com
          </h3>

          <h3>
            Role: Administrator
          </h3>

        </div>

      </div>

    </div>

  );

}

export default MyProfile;