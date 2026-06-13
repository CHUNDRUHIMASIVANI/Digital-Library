import React from "react";

import Navbar from "./Navbar";

import "../pages/AdminDashboard.css";

function Recommendations() {

  return (

    <div>

      {/* TOP NAVBAR */}
      <Navbar />

      <div className="admin-container">

        {/* SIDEBAR */}
        <div className="sidebar">

          <ul>

            <li>Dashboard</li>

            <li>User Manager</li>

            <li>Book Manager</li>

            <li>Wishlist</li>

          </ul>

        </div>

        {/* MAIN CONTENT */}
        <div className="main-content">

          <h1>
            Recommended Books 📚
          </h1>

          <table>

            <thead>

              <tr>

                <th>ID</th>
                <th>Book</th>
                <th>Author</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <td>1</td>
                <td>Atomic Habits</td>
                <td>James Clear</td>

              </tr>

              <tr>

                <td>2</td>
                <td>Ikigai</td>
                <td>Hector Garcia</td>

              </tr>

              <tr>

                <td>3</td>
                <td>The Alchemist</td>
                <td>Paulo Coelho</td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Recommendations;