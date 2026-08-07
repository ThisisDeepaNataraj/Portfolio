function Projects() {
  return (
    <section className="section" id="projects">
      <div className="fade-in">
        <div className="section-label">Selected Work</div>
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">

          <div className="project-card">
            <div className="project-num">01</div>
            <h3 className="project-title">Shield — The VeilGuard Framework for AI-Powered Offline Women Safety</h3>
            <p className="project-desc">
              An AI-powered offline Android app using CNN and NLP for real-time 
              voice trigger detection and emergency alerts — built to protect women 
              even without internet connectivity. Presented at IEEE Silicon Conference 
              at NIT and published in IEEE Xplore.
            </p>
            <div className="project-tech">
              <span className="tech-badge">CNN</span>
              <span className="tech-badge">NLP</span>
              <span className="tech-badge">TensorFlow</span>
              <span className="tech-badge">Android Studio</span>
              <span className="tech-badge">Python</span>
            </div>
            <div className="project-links">
              <a href="https://ieeexplore.ieee.org/document/11327402" target="_blank" rel="noreferrer" className="project-link">IEEE Xplore →</a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-num">02</div>
            <h3 className="project-title">Adaptive E-Commerce Platform for Book Retailing using Django</h3>
            <p className="project-desc">
              A fully responsive Django-based e-commerce platform for book retailing, 
              featuring product listings, cart management, user authentication, and a 
              clean, intuitive UI. Developed during internship at Gateway Software 
              Solutions, Coimbatore.
            </p>
            <div className="project-tech">
              <span className="tech-badge">Django</span>
              <span className="tech-badge">Python</span>
              <span className="tech-badge">HTML5</span>
              <span className="tech-badge">CSS3</span>
              <span className="tech-badge">MySQL</span>
            </div>
            <div className="project-links">
              <a href="https://deepanataraj.pythonanywhere.com/" target="_blank" rel="noreferrer" className="project-link">Live Demo →</a>
              <a href="https://github.com/ThisisDeepaNataraj/Bookshop" target="_blank" rel="noreferrer" className="project-link">GitHub →</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;