import { Link } from "react-router-dom";
import "./css/Homepage.css";
import "./css/About.css";
import ApagaZinvorIntroduction from "./videos/ApagaZinvor-Introduction.mp4";

export default function About() {
  return (
    <div className="inner-page">
      <section className="inner-page-hero">
        <span className="eyebrow">OUR STORY</span>
        <h1>
          Proud of our roots.
          <span>Inspired by our future.</span>
        </h1>
        <p>
          Apaga Zinvor is a youth camp where young people train like
          soldiers, travel together and grow into a generation that is
          ready to stand up for Armenia.
        </p>
      </section>

      <section className="about-section" aria-labelledby="about-video-title">
        <div className="about-section-heading">
          <span className="eyebrow">MEET APAGA ZINVOR</span>
          <h2 id="about-video-title">See what a camp looks like.</h2>
          <p>
            Watch our introduction to see how we train, travel and
            spend time together.
          </p>
        </div>
        <div className="about-video-wrap">
          <video
            className="about-video"
            src={ApagaZinvorIntroduction}
            controls
            preload="metadata"
          >
            Your browser does not support video.
          </video>
        </div>
      </section>

      <section className="about-section">
        <div className="about-section-heading">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>Training, trips and teamwork.</h2>
        </div>
        <div className="about-list">
          <article className="about-item">
            <span className="about-item-mark" />
            <h3>Camp training</h3>
            <p>
              Discipline, fitness and teamwork, trained the way soldiers
              train, with instructors who guide every step.
            </p>
          </article>
          <article className="about-item">
            <span className="about-item-mark" />
            <h3>Trips and events</h3>
            <p>
              We travel together and visit places that matter in
              Armenian history, so heritage becomes something you
              experience.
            </p>
          </article>
          <article className="about-item">
            <span className="about-item-mark" />
            <h3>A stronger Armenia</h3>
            <p>
              We want to prepare a generation that can defend Armenia
              and make it stronger.
            </p>
          </article>
        </div>
      </section>

      <section className="inner-page-content" style={{ marginTop: 80 }}>
        <article className="inner-page-card">
          <span className="eyebrow">OUR HERITAGE</span>
          <h2>Remember where we come from.</h2>
          <p>
            Armenian culture, history and traditions are an important
            part of our identity. We keep that heritage alive and pass
            it on to the next generation.
          </p>
        </article>
        <article className="inner-page-card blue-card">
          <span className="eyebrow">OUR COMMUNITY</span>
          <h2>Stronger together.</h2>
          <p>
            A connected community makes a difference. We bring people
            together through a shared Armenian identity.
          </p>
        </article>
        <article className="inner-page-card orange-card">
          <span className="eyebrow">OUR FUTURE</span>
          <h2>Building something lasting.</h2>
          <p>
            By supporting our community today, we help create a
            stronger future for the next generation.
          </p>
        </article>
      </section>

      <section className="about-section">
        <div className="about-parents">
          <div>
            <h2>Questions from parents?</h2>
            <p>
              Ask us about camp programmes, supervision and safety
              before you sign up.
            </p>
          </div>
          <Link to="/contact" className="button button-primary">
            Contact us <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}