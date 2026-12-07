import { Link } from "react-router-dom";
import "./AboutPage.css";

function AboutPage() {
  return (
    <article className="about-page">
      <section className="about-page-hero">
        <div className="about-page-copy">
          <p className="about-page-eyebrow">A little about us</p>
          <h1>Thoughtful digital experiences, made with purpose.</h1>
          <p className="about-page-intro">
            We bring strategy, design, and technology together to make websites
            that feel clear, useful, and distinctly yours.
          </p>
          <Link className="about-page-link" to="/#services">
            Explore what we do <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="about-page-image">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="A bright, creative workspace with a computer and desk"
          />
          <span className="about-page-image-label">Ideas into impact</span>
        </div>
      </section>

      <section className="about-page-values" aria-labelledby="about-values-title">
        <div className="about-page-section-heading">
          <p className="about-page-eyebrow">What guides us</p>
          <h2 id="about-values-title">Good work starts with good choices.</h2>
        </div>
        <div className="about-page-value-grid">
          <section className="about-page-value">
            <span>01</span>
            <h3>Clarity first</h3>
            <p>
              We make complex ideas easier to understand, navigate, and act on.
            </p>
          </section>
          <section className="about-page-value">
            <span>02</span>
            <h3>Made for people</h3>
            <p>
              Every detail is shaped around real needs and a thoughtful user
              experience.
            </p>
          </section>
          <section className="about-page-value">
            <span>03</span>
            <h3>Built with care</h3>
            <p>
              We pair considered design with dependable development from the
              first idea to launch.
            </p>
          </section>
        </div>
      </section>
    </article>
  );
}

export default AboutPage;