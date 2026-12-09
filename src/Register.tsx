
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "./css/Register.css";

export function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess(false);

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    // This is a frontend demo.
    // A backend is needed to create and save a real account.
    setSuccess(true);
  }

  return (
    <section className="register-page">
      <div className="register-card">
        <div className="register-brand">
          <span className="register-symbol">A</span>
          <span>APAGA ZINVOR</span>
        </div>

        <span className="eyebrow">JOIN OUR COMMUNITY</span>

        <h2>Create your account</h2>

        <p className="register-description">
          Become part of our community and start your journey
          with Apaga Zinvor.
        </p>

        <form className="register-form" onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full name</label>
          <input
            id="register-name"
            type="text"
            placeholder="Enter your full name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

          <label htmlFor="register-confirm-password">
            Confirm password
          </label>
          <input
            id="register-confirm-password"
            type="password"
            placeholder="Enter your password again"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) =>
              setConfirmPassword(event.target.value)
            }
            required
          />

          {error && (
            <p className="register-error" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="register-success" role="status">
              The form is valid! Account creation is not connected
              to a server yet, so your account has not been saved.
            </p>
          )}

          <button className="register-button" type="submit">
            Create Account <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="register-login">
          Already have an account?{" "}
          <Link to="/login">Sign in</Link>
        </p>

        <p className="register-terms">
          By creating an account, you agree to our terms and
          privacy policy.
        </p>
      </div>
    </section>
  );
}
