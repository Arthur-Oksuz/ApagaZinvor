
import ApagaZinvor from "./assets/ApagaZinvorLogo.jpg";
import ApagaZinvorArmeniaVlag from "./assets/ApagaZinvor-ArmeniaVlag.jpg";
import { Subscription } from "./Subscription";
import "./css/Homepage.css";

export default function HomePage() {
  return (
    <div className="homepage">
      <section className="hero">
        <div className="hero-glow hero-glow-red" />
        <div className="hero-glow hero-glow-blue" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            OUR HERITAGE. OUR FUTURE.
          </div>

          <h1>
            Keep our heritage alive.
            <span>Build our future together.</span>
          </h1>

          <p className="hero-description">
            Apaga Zinvor brings people together to celebrate Armenian
            identity, preserve our traditions and support the next
            generation.
          </p>

          <div className="hero-actions">
            <a href="#memberships" className="button button-primary">
              Explore Memberships <span aria-hidden="true">↗</span>
            </a>
            <a href="#mission" className="button button-secondary">
              Discover Our Mission
            </a>
          </div>

          <div className="hero-note">
            <span className="hero-note-dot" />
            Connected by heritage. United for tomorrow.
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src={ApagaZinvor}
              alt="Apaga Zinvor logo"
              className="hero-logo-image"
            />
          </div>

          <div className="flag-card">
            <img
              src={ApagaZinvorArmeniaVlag}
              alt="The Armenian flag"
              className="flag-image"
            />
            <div>
              <span className="flag-card-label">ONE HERITAGE</span>
              <strong>Armenia, always.</strong>
            </div>
          </div>

          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />
        </div>
      </section>

      <section className="values-section" id="mission">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE STAND FOR</span>
          <h2>A heritage that brings us together.</h2>
          <p>
            Our roots connect us. Our community empowers us. Our future
            inspires us.
          </p>
        </div>

        <div className="values-grid">
          <article className="value-card value-card-red">
            <span className="value-number">01</span>
            <div className="value-icon" aria-hidden="true">✦</div>
            <h3>Our Heritage</h3>
            <p>
              Celebrate Armenian history, culture, traditions and identity.
            </p>
          </article>

          <article className="value-card value-card-blue">
            <span className="value-number">02</span>
            <div className="value-icon" aria-hidden="true">◎</div>
            <h3>Our Community</h3>
            <p>
              Create meaningful connections between Armenians everywhere.
            </p>
          </article>

          <article className="value-card value-card-orange">
            <span className="value-number">03</span>
            <div className="value-icon" aria-hidden="true">✧</div>
            <h3>Our Future</h3>
            <p>
              Help new generations carry our culture forward with pride.
            </p>
          </article>
        </div>
      </section>

      <section className="membership-section" id="memberships">
        <div className="section-heading">
          <span className="eyebrow">BE PART OF SOMETHING BIGGER</span>
          <h2>Choose your membership.</h2>
          <p>
            Find the membership that works for you and become part of
            our growing community.
          </p>
        </div>

        <Subscription />
      </section>

      <section className="closing-section">
        <div>
          <span className="eyebrow">OUR FUTURE STARTS TOGETHER</span>
          <h2>Keep the spirit of Armenia alive.</h2>
          <p>
            Become part of a community that values its past and believes
            in its future.
          </p>
        </div>

        <a href="/register" className="button button-primary">
          Become a Member <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
  );
}
