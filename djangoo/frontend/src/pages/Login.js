import React, { useState } from "react";
import axios from "axios";
import "../styles/theme.css";

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", {
        username,
        password,
      });

      // ✅ Store user data and token
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      // ✅ Set default authorization header for future requests
      axios.defaults.headers.common['Authorization'] = `Token ${res.data.token}`;

      alert("Login Successful ✅");

      // ✅ Set user in state
      setUser(res.data.user);

      // ✅ Redirect
      window.location.href = "/dashboard";

    } catch (err) {
      console.log(err.response);
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div
      className="container"
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="card-custom"
        style={{
          width: "350px",
          background: "linear-gradient(135deg, #6a5acd, #1e90ff)",
          color: "white",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Welcome Back 👋
        </h2>

        <input
          className="form-control"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-light"
          style={{ width: "100%", marginTop: "10px" }}
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;