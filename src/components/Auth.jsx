
import { useState } from "react";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

export default function Auth({ initialMode = "login" }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const isLogin = mode === "login";

  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
    setPassword("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "login" : "signup";

      await axios.post(
        `${API}/api/auth/${endpoint}`,
        {
          name,
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      navigate("/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSuccess(response) {
    setError("");
    setLoading(true);

    try {
      await axios.post(
        `${API}/api/auth/google`,
        {
          credential: response.credential,
        },
        {
          withCredentials: true,
        }
      );

      navigate("/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Google login failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">

      {/* Background effects */}
      <div className="orb orb-one"></div>
      <div className="orb orb-two"></div>
      <div className="orb orb-three"></div>

      <div className="auth-wrapper">

        {/* Logo */}
        <div className="brand">
          <div className="brand-icon">✦</div>
          <span>NEXORA</span>
        </div>

        {/* Authentication card */}
        <section className="glass-card">

          <div className="auth-header">
            <div className="welcome-icon">✧</div>

            <h1>
              {isLogin
                ? "Welcome Back!"
                : "Create Account"}
            </h1>

            <p>
              {isLogin
                ? "Sign in to continue your journey."
                : "Join us and start your journey today."}
            </p>
          </div>

          {/* Tabs */}
          <div className="auth-tabs">

            <button
              type="button"
              className={isLogin ? "active" : ""}
              onClick={() => switchMode("login")}
            >
              Login
            </button>

            <button
              type="button"
              className={!isLogin ? "active" : ""}
              onClick={() => switchMode("signup")}
            >
              Sign Up
            </button>

          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="auth-form"
          >

            {!isLogin && (
              <div className="input-group">
                <label>Full Name</label>

                <div className="input-box">
                  <span className="field-icon">♙</span>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    minLength={2}
                    maxLength={150}
                    required
                  />
                </div>
              </div>
            )}

            <div className="input-group">
              <label>Email Address</label>

              <div className="input-box">
                <span className="field-icon">✉</span>

                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>

              <div className="input-box">
                <span className="field-icon">♙</span>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={10}
                  maxLength={72}
                  autoComplete={
                    isLogin
                      ? "current-password"
                      : "new-password"
                  }
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="forgot-row">
                <button
                  type="button"
                  onClick={() =>
                    setError("Password recovery is not configured yet.")
                  }
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {error && (
              <div
                className="error-box"
                role="alert"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign In"
                  : "Create Account"}

              {!loading && <span>→</span>}
            </button>

          </form>

          {/* Divider */}
          <div className="divider">
            <span></span>
            <p>OR CONTINUE WITH</p>
            <span></span>
          </div>

          {/* Google login */}
          <div className="google-container">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() =>
                setError("Google login failed")
              }
              text="continue_with"
              theme="outline"
              shape="rectangular"
              width={320}
            />
          </div>

          {/* Footer */}
          <div className="auth-footer">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() =>
                switchMode(
                  isLogin ? "signup" : "login"
                )
              }
            >
              {isLogin
                ? "Create account"
                : "Sign in"}
            </button>
          </div>

        </section>

        <p className="bottom-text">
          <span>✦</span> Secure authentication powered by Nexora
        </p>

      </div>
    </main>
  );
}
