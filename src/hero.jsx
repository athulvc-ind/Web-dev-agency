import './hero.css';
import { Link } from 'react-router-dom';

function Hero() {
    return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span /> Independent digital studio</p>
          <h1>We make the web work <span>harder for you.</span></h1>
          <p className="hero-description">
            Strategy, design, and development for brands ready to make a
            meaningful impression online.
          </p>
          <div className="hero-actions">
            <Link className="hero-primary-link" to="/contact">
              Start a project <span aria-hidden="true">↗</span>
            </Link>
            <Link className="hero-secondary-link" to="/services">
              Explore our services
            </Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-mark" aria-hidden="true">✳</span>
            <p>Small team. Big-picture thinking.<br />Built around your goals.</p>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85"
            alt="Creative workspace with a computer and design tools"
          />
          <div className="hero-visual-caption">
            <span>Digital, with intention.</span>
            <span aria-hidden="true">01 / 03</span>
          </div>
          <div className="hero-floating-card">
            <span className="hero-floating-dot" />
            <span>From first idea<br />to final launch</span>
          </div>
        </div>
      </div>
      <div className="hero-bottomline">
        <span>Good work, made together</span>
        <span aria-hidden="true">Scroll to explore ↓</span>
      </div>
    </section>
    );
}

export default Hero;