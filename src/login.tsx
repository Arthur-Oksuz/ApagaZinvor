import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "./css/Auth.css";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess(false);

    if (!email.trim() || !password) {
      setError("Fill in your email address and password.");
      return;
    }

    // Frontend demo: a backend is needed to check real accounts.
    setSuccess(true);
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="auth-symbol">AZ</span>
          <span>APAGA ZINVOR</span>
        </div>

        <h2>Welcome back</h2>
        <p className="auth-description">
          Sign in to see your membership and the next camps and trips.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>
          <div className="auth-password">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="auth-toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-pressed={showPassword}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="auth-row">
            <label className="auth-check">
              <input type="checkbox" /> Remember me
            </label>
            <Link to="/contact">Forgot password?</Link>
          </div>

          {error && (
            <p className="auth-error" role="alert">{error}</p>
          )}
          {success && (
            <p className="auth-success" role="status">
              The form is valid. Signing in is not connected to a server
              yet, so nothing was checked.
            </p>
          )}

          <button className="auth-button" type="submit">
            Sign in <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="auth-switch">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </section>
  );
}