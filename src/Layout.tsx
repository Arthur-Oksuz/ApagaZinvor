import { NavLink, Outlet, Link } from "react-router-dom";
import { Footer } from "./Footer";
import "./css/Homepage.css";

export function Layout() {
  return (
    <div className="site-layout">
      <header className="site-header">
        <div className="nav-container">
          <Link to="/" className="brand">
            <span className="brand-mark">AZ</span>
            <span className="brand-name">
              APAGA <span>ZINVOR</span>
            </span>
          </Link>

          <nav className="nav">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register" className="nav-cta">
              Join Us <span aria-hidden="true">↗</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}