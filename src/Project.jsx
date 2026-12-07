import './Project.css';

function Projects() {
  return (
    <section className="projects">
      <div className="projects-inner">
        <div className="projects-heading">
          <div>
            <p className="projects-eyebrow">Selected work</p>
            <h2>Made to make a difference.</h2>
          </div>
          <p>Ideas turned into useful, memorable digital experiences.</p>
        </div>

      <div className="project-container">
        <div className="project-card">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f"
            alt="Analytics dashboard displayed on a laptop"
          />
          <div className="project-card-copy">
          <span>Digital experience</span>
          <h3>Website Design</h3>
          <p>A considered online presence built to make information easy to find.</p>
          </div>
        </div>

        <div className="project-card">
          <img
            src="https://images.unsplash.com/photo-1558655146-9f40138edfeb"
            alt="Colorful creative branding and design materials"
          />
          <div className="project-card-copy">
          <span>Brand identity</span>
          <h3>Graphic Design</h3>
          <p>A confident visual language with consistency across every touchpoint.</p>
          </div>
        </div>

        <div className="project-card">
          <img
            src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
            alt="Design team reviewing a user interface together"
          />
          <div className="project-card-copy">
          <span>Product design</span>
          <h3>UI Design</h3>
          <p>A friendly, focused interface designed around real user needs.</p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Projects;