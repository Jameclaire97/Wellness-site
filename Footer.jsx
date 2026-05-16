import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-blob" />
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">Solace <em>&</em> Roots</span>
            <p className="footer-tagline">Wellness coaching rooted in nature,<br/>guided by your truth.</p>
            <div className="footer-socials">
              {["Instagram","Facebook","LinkedIn","Pinterest"].map(s=>(
                <a key={s} href="#" className="social-link">{s[0]}</a>
              ))}
            </div>
          </div>
          <div className="footer-nav-cols">
            <div className="footer-col">
              <h4>Explore</h4>
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/approach">Approach</Link>
              <Link to="/testimonials">Stories</Link>
            </div>
            <div className="footer-col">
              <h4>Work Together</h4>
              <Link to="/pricing">Pricing</Link>
              <Link to="/booking">Book a Call</Link>
            </div>
            <div className="footer-col">
              <h4>Connect</h4>
              <a href="mailto:hello@solaceroots.com">hello@solaceroots.com</a>
              <span>Al Ain, UAE · Worldwide</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Solace & Roots. All rights reserved.</p>
          <p>Crafted with intention · Powered by purpose</p>
        </div>
      </div>
    </footer>
  );
}
