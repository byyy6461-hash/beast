import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { id, name, email }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  // Real login using backend API
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:8060/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }
      // Store token in localStorage
      localStorage.setItem("token", data.token);
      setUser({
        id: data.id,
        username: data.username || data.name || data.email || "User",
        name: data.name || data.username || data.email || "User",
        email: data.email,
        ...data // in case backend returns more fields
      });
    } catch (err) {
      setError("Network error");
    }
    setLoading(false);
  };


  // Real signup using backend API
  const signup = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:8060/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, email, password }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error || "Signup failed");
        setLoading(false);
        return;
      }
      // Auto-login after signup
      await login(email, password);
    } catch (err) {
      setError("Network error");
    }
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  // On mount, check for token and fetch user info if present
  React.useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !user) {
      fetch("http://localhost:8060/api/users/me", {
        headers: { "Authorization": `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          setUser({
            id: data.id,
            username: data.username,
            name: data.name || data.username,
            email: data.email,
          });
        })
        .catch(err => {
          console.error("Failed to fetch user:", err);
          localStorage.removeItem("token"); // Invalid token
        });
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, login, signup, logout, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
};
