import React, { useState } from "react";
import { useAuth } from "../../AuthContext";
import './Auth.css';

const Signup = ({ onSwitch }) => {
  const { signup, loading, error } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    if (!name || !email || !password) {
      setFormError("Please fill all fields.");
      return;
    }
    await signup(name, email, password);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <i className="fas fa-user-plus auth-icon signup-icon"></i>
          <h2 className="auth-title">Create Account</h2>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-container">
            <input
              type="text"
              placeholder="Name"
              className="auth-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
            <i className="fas fa-user input-icon"></i>
          </div>
          <div className="auth-input-container">
            <input
              type="email"
              placeholder="Email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
            <i className="fas fa-envelope input-icon"></i>
          </div>
          <div className="auth-input-container">
            <input
              type="password"
              placeholder="Password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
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
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>
        <div className="auth-switch">
          <span>Already have an account?</span>
          <button
            onClick={onSwitch}
            className="auth-switch-button"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
