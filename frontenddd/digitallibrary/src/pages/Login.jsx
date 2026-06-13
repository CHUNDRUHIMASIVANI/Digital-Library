import axios from "axios";

import { useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(

        "http://localhost:8001/users/login",

        {
          email,
          password
        }

      );

      if(response.data) {

        localStorage.setItem(
          "user",
          JSON.stringify(response.data)
        );

        navigate("/admin");

      }

      else {

        alert("Invalid Credentials");

      }

    }

    catch(error) {

      alert("Login Failed");

      console.log(error);

    }

  };

  return (

    <div className="login-container">

      <form
        onSubmit={handleLogin}
        className="login-form"
      >

        <h2>
          Welcome Back 📚
        </h2>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">

          Login

        </button>

        <p>

          Don&apos;t have an account?

          <Link to="/signup">

            Sign Up

          </Link>

        </p>

      </form>

    </div>

  );

}

export default Login;