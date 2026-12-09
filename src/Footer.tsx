import { Link } from "react-router-dom";
import "./css/Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-about">
          <Link to="/" className="brand">
            <span className="brand-mark">AZ</span>
            <span className="brand-name">
              APAGA <span>ZINVOR</span>
            </span>
          </Link>
          <p>
            A youth camp that trains, travels and grows together,
            keeping Armenian heritage alive and building a stronger
            Armenia.
          </p>
        </div>

        <nav className="footer-column" aria-label="Explore">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <nav className="footer-column" aria-label="Members">
          <h4>Members</h4>
          <a href="/#memberships">Memberships</a>
          <Link to="/register">Join us</Link>
          <Link to="/login">Login</Link>
        </nav>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Apaga Zinvor</span>
        <span className="footer-colors" aria-label="Armenian flag colors">
          <span />
          <span />
          <span />
        </span>
        <span>Our heritage. Our future.</span>
      </div>
    </footer>
  );
}