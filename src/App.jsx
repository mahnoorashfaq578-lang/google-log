
import { useEffect, useState } from "react";

import {
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import axios from "axios";

import Auth from "./components/Auth";

const API = import.meta.env.VITE_API_URL;

// Dashboard
function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API}/api/auth/me`, {
      withCredentials: true,
    })
      .then((response) => {
        setUser(response.data.user);
      })
      .catch(() => {
        navigate("/login", { replace: true });
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate]);

  async function handleLogout() {
    try {
      await axios.post(
        `${API}/api/auth/logout`,
        {},
        { withCredentials: true }
      );

      navigate("/login", { replace: true });

    } catch (error) {
      alert("Logout failed. Please try again.");
    }
  }

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading...
      </div>
    );
  }

  if (!user) return null;

  return (
    <main className="auth-page">

      <div className="orb orb-one"></div>
      <div className="orb orb-two"></div>

      <section className="glass-card dashboard-card">

        <div className="brand-icon">
          ✦
        </div>

        <h1>Welcome, {user.name}!</h1>

        <p>
          You have successfully logged in.
        </p>

        <div className="dashboard-info">
          <strong>Account Information</strong>

          <span>Name: {user.name}</span>

          <span>Email: {user.email}</span>
        </div>

        <button
          className="submit-btn"
          onClick={handleLogout}
        >
          Logout →
        </button>

      </section>

    </main>
  );
}

// Main App
export default function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={
          <Navigate to="/login" replace />
        }
      />

      <Route
        path="/login"
        element={
          <Auth initialMode="login" />
        }
      />

      <Route
        path="/signup"
        element={
          <Auth initialMode="signup" />
        }
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="*"
        element={
          <Navigate to="/login" replace />
        }
      />

    </Routes>
  );
}
