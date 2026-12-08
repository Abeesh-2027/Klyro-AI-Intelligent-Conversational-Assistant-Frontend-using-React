import { useState } from "react";
import "./Login.css";
import Logo from "./assets/Logo.png";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanUsername = username.trim();

    if (!cleanUsername) {
      setError("Please enter your name.");
      return;
    }

    if (!/^\d{5}$/.test(password)) {
      setError("Password must contain exactly 5 digits.");
      return;
    }

    setError("");
    onLogin(cleanUsername);
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <img src={Logo} alt="Klyro AI logo" className="login-logo" />
          <h1>Klyro AI</h1>
        </div>

        <h2>Welcome back</h2>
        <p className="login-subtitle">
          Sign in to start a conversation with Klyro AI.
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="login-username">Your name</label>
          <input
            id="login-username"
            type="text"
            placeholder="Enter your name"
            autoComplete="username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            maxLength={60}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter 5-digit password"
            autoComplete="current-password"
            inputMode="numeric"
            maxLength={5}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value.replace(/\D/g, "").slice(0, 5));
              setError("");
            }}
            required
          />

          {error && <p className="login-error" role="alert">{error}</p>}

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

      </section>
    </main>
  );
}