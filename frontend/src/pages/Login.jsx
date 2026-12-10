import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        username: username.trim(),
        password,
      });

      const data = response.data;

      // Accept common JWT response field names.
      const token =
        data.token || data.jwt || data.accessToken;

      if (!token) {
        console.log("Login response:", data);
        setError(
          "Login API responded, but no token was found. Check the console."
        );
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("username", username.trim());

      // Read role from the response if provided.
      const role =
        data.role ||
        data.user?.role ||
        data.authorities?.[0]?.authority ||
        "";

      if (role) {
        localStorage.setItem("role", String(role));
      }

      if (onLogin) {
        onLogin({
          ...data,
          token,
          username: username.trim(),
          role,
        });
      }

      navigate("/rooms");
    } catch (err) {
      console.error("Login error:", err);
      console.error("Status:", err.response?.status);
      console.error("Response:", err.response?.data);

      if (err.response) {
        const status = err.response.status;

        setError(
          `Login failed (${status}): ${
            typeof err.response.data === "string"
              ? err.response.data
              : JSON.stringify(err.response.data)
          }`
        );
      } else {
        setError(
          "Cannot connect to the backend. Check that Spring Boot is running on port 8080."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Hostel Login</h1>
        <p>Sign in to manage hostel rooms</p>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          autoComplete="username"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          autoComplete="current-password"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
