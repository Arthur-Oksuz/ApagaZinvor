
import { useState, type FormEvent } from "react";
import "./css/Homepage.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }
    
    setSubmitted(true);
  }

  return (
    <div className="inner-page">
      <section className="inner-page-hero">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1>
          Let's start a
          <span>conversation.</span>
        </h1>
        <p>
          Have a question or want to learn more about Apaga Zinvor?
          We'd love to hear from you.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-information">
          <span className="eyebrow">CONTACT US</span>
          <h2>We're here to listen.</h2>
          <p>
            Send us a message using the form. We look forward to
            hearing from you.
          </p>

          <div className="contact-highlight">
            <span className="contact-highlight-icon">✦</span>
            <div>
              <strong>One community</strong>
              <p>Connected through Armenian heritage.</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-success" role="status">
              <span className="success-icon">✓</span>
              <h2>Thank you!</h2>
              <p>
                Your message has been recorded in this page's state.
                To deliver it to us, the form needs a backend or an
                email service.
              </p>
              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
              >
                Write another message
              </button>
            </div>
          ) : (
            <>
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />

              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="How can we help?"
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
              />

              <button className="button button-primary" type="submit">
                Send message <span aria-hidden="true">↗</span>
              </button>
            </>
          )}
        </form>
      </section>
    </div>
  );
}
