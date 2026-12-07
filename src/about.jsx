import "./about.css";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about">
      <div className="about-copy">
        <p className="about-eyebrow">A little about us</p>
        <h2>We believe good design should make things feel <span>simple.</span></h2>
        <p>
          We bring strategy, design, and technology together to make websites
          that are useful, memorable, and made for real people.
        </p>
        <Link className="about-link" to="/about">
          More about our approach <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=85"
          alt="Warm, collaborative creative studio"
        />
        <div className="about-image-note">
          <strong>People first.</strong>
          <span>Purpose in every pixel.</span>
        </div>
      </div>
    </section>
  );
}

export default About;