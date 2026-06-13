import React, { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import axios from "axios";

import "./AdminDashboard.css";

function UserManager() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:8001/users")

      .then((response) => {

        setUsers(response.data);

      })

      .catch((error) => {

        console.log(error);

      });

  }, []);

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
            User Manager 👤
          </h1>

          <table>

            <thead>

              <tr>

                <th>ID</th>

                <th>Name</th>

                <th>Email</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {users.length > 0 ? (

                users.map((user) => (

                  <tr key={user.id}>

                    <td>{user.id}</td>

                    <td>{user.name}</td>

                    <td>{user.email}</td>

                    <td>

                      ✏️ 🗑️

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="4">

                    No Users Found

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default UserManager;