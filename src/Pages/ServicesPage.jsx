import { Link } from "react-router-dom";
import "./ServicesPage.css";

const services = [
  {
    number: "01",
    title: "Web Design",
    description:
      "Thoughtful, responsive websites that make your brand clear and easy to explore.",
    detail: "UX research · Visual design · Prototyping",
  },
  {
    number: "02",
    title: "Development",
    description:
      "Reliable, accessible web experiences built to work smoothly across devices.",
    detail: "Frontend development · Accessibility · Optimization",
  },
  {
    number: "03",
    title: "Digital Marketing",
    description:
      "A practical digital presence that helps the right people find and connect with you.",
    detail: "Content strategy · SEO foundations · Campaigns",
  },
];

function ServicesPage() {
  return (
    <article className="services-page">
      <header className="services-page-header">
        <p className="services-page-eyebrow">What we do</p>
        <h1>Good ideas deserve great execution.</h1>
        <p className="services-page-intro">
          From the first sketch to the final launch, we create digital
          experiences that help your business move forward.
        </p>
      </header>

      <section className="services-page-list" aria-label="Our services">
        {services.map((service) => (
          <article className="services-page-card" key={service.number}>
            <span className="services-page-number">{service.number}</span>
            <div className="services-page-card-copy">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <span className="services-page-detail">{service.detail}</span>
            </div>
            <span className="services-page-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </section>

      <section className="services-page-cta">
        <div>
          <p className="services-page-eyebrow">Have a project in mind?</p>
          <h2>Let’s make it happen.</h2>
        </div>
        <Link to="/contact">Talk to us <span aria-hidden="true">→</span></Link>
      </section>
    </article>
  );
}

export default ServicesPage;
