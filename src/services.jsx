import './services.css';
import { Link } from 'react-router-dom';

const services = [
    {
        number: "01",
        title: "Web Design",
        description: "Clear, responsive designs shaped around your brand and your customers."
    },
    {
        number: "02",
        title: "Development",
        description: "Thoughtful, reliable websites built to perform across every screen."
    },
    {
        number: "03",
        title: "Digital Marketing",
        description: "Digital foundations that help the right people discover your business."
    }
];

function Services() {
    return (
    <section className="services">
      <div className="services-inner">
        <div className="services-heading">
          <div>
            <p className="services-eyebrow">What we do</p>
            <h2>Everything you need to move forward.</h2>
          </div>
          <Link to="/services">All services <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="service-container">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to="/services" aria-label={`Learn more about ${service.title}`}>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Services;