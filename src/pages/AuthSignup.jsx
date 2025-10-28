import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn } from "../lib/auth";
import { toast } from "react-toastify";

export default function AuthSignup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email))
      e.email = "Valid email is required";
    if (!password || password.length < 6)
      e.password = "Password must be at least 6 characters";
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    //  Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem("ticketapp_users") || "[]");

    //  Check if user already exists
    if (users.some((u) => u.email === email)) {
      toast.error("A user with this email already exists.");
      return;
    }

    //  Add new user and save
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("ticketapp_users", JSON.stringify(users));

    //  Sign in and create session
    signIn({ name, email });
    toast.success("Signup successful — welcome!");
    navigate("/dashboard");
  };

  return (
    <div className="signup-view">
      <h2>Sign up</h2>
      <form onSubmit={onSubmit} aria-label="signup form">
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <div className="error">{errors.email}</div>}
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
          {errors.password && <div className="error">{errors.password}</div>}
        </div>

        <div className="create-account-btn">
          <button className="btn" type="submit">
            Create account
          </button>
          <a href="/auth/login" className="btn ghost">
            Have an account?
          </a>
        </div>
      </form>
    </div>
  );
}
