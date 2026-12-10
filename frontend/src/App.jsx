
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Rooms from "./pages/Rooms";
import "./App.css";

function HostelApp() {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");

    if (!token) return null;

    return {
      token,
      role: localStorage.getItem("role") || "RESIDENT",
      username: localStorage.getItem("username") || "",
    };
  });

  const navigate = useNavigate();

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    setUser(null);
    navigate("/");
  };

  return (
    <>
      {user && (
        <nav className="navbar">
          <Link to="/rooms" className="brand">
            Hostel Management
          </Link>

          <div className="nav-right">
            <span>
              {user.username} ({user.role})
            </span>

            <button onClick={handleLogout}>
              Logout
            </button>
          </div>
        </nav>
      )}

      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Navigate to="/rooms" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/rooms" replace />
            ) : (
              <Register />
            )
          }
        />

        <Route
          path="/rooms"
          element={
            user ? (
              <Rooms role={user.role} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="*"
          element={<Navigate to={user ? "/rooms" : "/"} replace />}
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <HostelApp />
    </BrowserRouter>
  );
}

export default App;
