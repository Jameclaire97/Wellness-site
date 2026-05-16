import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/about",        label: "About" },
  { to: "/services",     label: "Services" },
  { to: "/approach",     label: "Approach" },
  { to: "/testimonials", label: "Stories" },
  { to: "/pricing",      label: "Pricing" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <Link to="/" className="nav-logo">Solace <em>&</em> Roots</Link>

        <button className={`menu-toggle ${open ? "open" : ""}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span /><span />
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map(l => (
            <Link key={l.to} to={l.to} className={`nav-link ${location.pathname === l.to ? "active" : ""}`}>
              {l.label}
            </Link>
          ))}
          <Link to="/booking" className="nav-cta">Book a Call</Link>
        </div>
      </div>
    </nav>
  );
}
