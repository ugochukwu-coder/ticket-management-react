import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn } from "../lib/auth";
import { toast } from "react-toastify";

export default function AuthLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Demo fallback user
  const demoUser = { name: "Demo User", email: "test@example.com", password: "password123" };

  const onSubmit = (ev) => {
    ev.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    //  1. Check demo user
    if (email === demoUser.email && password === demoUser.password) {
      signIn({ name: demoUser.name, email: demoUser.email });
      toast.success("Logged in — welcome back!");
      navigate("/dashboard");
      return;
    }

    //  2. Check registered users from localStorage
    const users = JSON.parse(localStorage.getItem("ticketapp_users") || "[]");
    const user = users.find((u) => u.email === email && u.password === password);

    if (user) {
      signIn({ name: user.name, email: user.email });
      toast.success("Logged in successfully!");
      navigate("/dashboard");
      return;
    }

    //  3. Otherwise, invalid
    setError("Invalid credentials");
    toast.error("Invalid credentials");
  };

  return (
    <div className="login-view">
      <h2>Login</h2>
      <form onSubmit={onSubmit} aria-label="login form">
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <div className="error" role="alert">{error}</div>}

        <div className="login-btn">
          <button className="btn" type="submit">
            Login
          </button>
          <a href="/auth/signup" className="btn ghost signup-route">
            Sign up
          </a>
        </div>
      </form>
    </div>
  );
}
