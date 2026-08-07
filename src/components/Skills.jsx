function Skills() {
  return (
    <section className="section" id="skills">
      <div className="fade-in">
        <div className="section-label">What I work with</div>
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="skills-intro">
          I work across the full stack — from building responsive UIs with React 
          to developing backend systems with Django and Python. I also have hands-on 
          experience in AI/ML through my published research work.
        </p>
        <div className="skills-grid">
          <div className="skill-group">
            <h3>Frontend</h3>
            <div className="skill-tags">
              <span className="skill-tag">HTML5</span>
              <span className="skill-tag">CSS3</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">React.js</span>
              <span className="skill-tag">Responsive Design</span>
            </div>
          </div>
          <div className="skill-group">
            <h3>Backend & Database</h3>
            <div className="skill-tags">
              <span className="skill-tag">Python</span>
              <span className="skill-tag">Django</span>
              <span className="skill-tag">MySQL</span>
              <span className="skill-tag">SQL</span>
            </div>
          </div>
          <div className="skill-group">
            <h3>AI / ML</h3>
            <div className="skill-tags">
              <span className="skill-tag">CNN</span>
              <span className="skill-tag">NLP</span>
              <span className="skill-tag">TensorFlow</span>
              <span className="skill-tag">Android Studio</span>
            </div>
          </div>
          <div className="skill-group">
            <h3>Tools & Workflow</h3>
            <div className="skill-tags">
              <span className="skill-tag">Git</span>
              <span className="skill-tag">GitHub</span>
              <span className="skill-tag">VS Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;