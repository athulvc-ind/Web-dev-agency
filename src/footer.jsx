import './Footer.css';
import { Link } from 'react-router-dom';

const currentYear = new Date().getFullYear();

function Footer() {
    return (
        <footer className="footer">
          <div className="footer-inner">
            <section className="footer-cta">
              <div>
                <p className="footer-eyebrow">Have something in mind?</p>
                <h2>Let’s make it meaningful.</h2>
              </div>
              <Link to="/contact" className="footer-cta-link">
                Start a conversation <span aria-hidden="true">↗</span>
              </Link>
            </section>

            <div className="footer-main">
              <div className="footer-content">
                <Link className="footer-brand" to="/">
                  <span aria-hidden="true">✳</span> AGENCY
                </Link>
                <p>
                  Strategy, design, and development for a more thoughtful
                  digital world.
                </p>
              </div>

              <nav className="footer-links" aria-label="Footer navigation">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/services">Services</Link>
                <Link to="/contact">Contact</Link>
              </nav>
            </div>

            <div className="footer-bottom">
              <p>© {currentYear} Limenzy. All rights reserved.</p>
              <Link to="/contact">Made for what’s next <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </footer>
    );
}

export default Footer;