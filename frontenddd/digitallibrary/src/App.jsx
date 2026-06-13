import React from "react";

import {
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";

import Signup from "./pages/Signup";

import Library from "./pages/Library";

import Wishlist from "./pages/Wishlist";

import AdminDashboard from "./pages/AdminDashboard";

import NotFound from "./pages/NotFound";

import UserManager from "./pages/UserManager";

import BookManager from "./pages/BookManager";

import MyProfile from "./pages/MyProfile";

import Recommendations from "./components/Recommendations";

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/library"
        element={<Library />}
      />

      <Route
  path="/users"
  element={<UserManager />}
/>

<Route
  path="/books"
  element={<BookManager />}
/>

<Route
  path="/profile"
  element={<MyProfile />}
/>

      <Route
        path="/recommendations"
        element={<Recommendations />}
      />

      <Route
        path="/wishlist"
        element={<Wishlist />}
      />

      <Route
        path="/admin"
        element={<AdminDashboard />}
      />

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>

  );

}

export default App;