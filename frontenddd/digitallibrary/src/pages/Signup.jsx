import axios from "axios";

import { useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

function Signup() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        "http://localhost:8001/users/register",

        {
          name,
          email,
          password
        }

      );

      alert("Signup Successful");

      navigate("/");

    }

    catch(error) {

      alert("Signup Failed");

      console.log(error);

    }

  };

  return (

    <div className="login-container">

      <form
        onSubmit={handleSignup}
        className="login-form"
      >

        <h2>
          Create Account 📚
        </h2>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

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

          Signup

        </button>

        <p>

          Already have an account?

          <Link to="/">

            Login

          </Link>

        </p>

      </form>

    </div>

  );

}

export default Signup;