import React from "react";

import { Link } from "react-router-dom";

import "./AdminDashboard.css";

function BookManager() {

  const books = [

    {
      id: 1,
      title: "Harry Potter and the Sorcerer's Stone",
      author: "J.K. Rowling"
    },

    {
      id: 2,
      title: "Harry Potter and the Chamber of Secrets",
      author: "J.K. Rowling"
    },

    {
      id: 3,
      title: "Harry Potter and the Prisoner of Azkaban",
      author: "J.K. Rowling"
    }

  ];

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

          <li>My Profile</li>

        </ul>

      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        <div className="dashboard-card">

          <h1>
            Book Manager 📚
          </h1>

          <table>

            <thead>

              <tr>

                <th>ID</th>

                <th>Book Name</th>

                <th>Author</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {books.map((book) => (

                <tr key={book.id}>

                  <td>{book.id}</td>

                  <td>{book.title}</td>

                  <td>{book.author}</td>

                  <td>

                    ✏️ 🗑️

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default BookManager;