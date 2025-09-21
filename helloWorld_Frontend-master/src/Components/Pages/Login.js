import React, { useState } from "react";
import { useAuth } from "../../AuthContext";
import './Auth.css';

const Login = ({ onSwitch }) => {
  const { login, loading, error } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    if (!username || !password) {
      setFormError("Please enter both username and password.");
      return;
    }
    await login(username, password);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <i className="fas fa-user-circle auth-icon"></i>
          <h2 className="auth-title">Login</h2>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-container">
            <input
              type="text"
              placeholder="Username"
              className="auth-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
            <i className="fas fa-user input-icon"></i>
          </div>
          <div className="auth-input-container">
            <input
              type="password"
              placeholder="Password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <i className="fas fa-lock input-icon"></i>
          </div>
          {(formError || error) && (
            <div className="auth-error">{formError || error}</div>
          )}
          <button
            type="submit"
            className={`auth-button ${loading ? 'auth-loading' : ''}`}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <div className="auth-switch">
          <span>Don't have an account?</span>
          <button
            onClick={onSwitch}
            className="auth-switch-button"
          >
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
