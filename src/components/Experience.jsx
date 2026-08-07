function Experience() {
  return (
    <section className="section" id="experience">
      <div className="exp-edu-grid fade-in">

        <div>
          <div className="section-label">Internship</div>
          <h2 className="section-title">Experience</h2>
          <div className="timeline-item">
            <div className="timeline-date">Aug 2025</div>
            <div className="timeline-line"></div>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>Python Full-Stack Developer Intern</h3>
              <div className="timeline-org">Gateway Software Solutions · Coimbatore</div>
              <ul>
                <li>Worked with Python and Django for web application development</li>
                <li>Assisted in frontend design using HTML, CSS, and JavaScript</li>
                <li>Gained hands-on experience in backend logic and database handling</li>
                <li>Developed and deployed a book retailing e-commerce platform</li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <div className="section-label">Education</div>
          <h2 className="section-title">Academic Background</h2>
          <div className="timeline-item">
            <div className="timeline-date">2022–2026</div>
            <div className="timeline-line"></div>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>B.Tech Information Technology</h3>
              <div className="timeline-org">Nandha College of Technology · Erode</div>
              <p>CGPA 8.11 · Specializing in frontend development, AI/ML, and full-stack web applications. Active participant in technical symposiums and inter-college events.</p>
            </div>
          </div>
          <div style={{marginTop:"3rem"}}>
            <div className="section-label" style={{marginBottom:"1.5rem"}}>Certifications</div>
            <div className="timeline-item">
              <div className="timeline-date">2025</div>
              <div className="timeline-dot" style={{background:"var(--paper)"}}></div>
              <div className="timeline-content">
                <h3>Presented Paper in NIT Nagaland</h3>
                <div className="timeline-org">IEEE Silicon Conference · NIT</div>
                <p>Presented the VeilGuard Framework for AI-Powered Offline Women Safety. Paper published in IEEE Xplore. Research covers offline CNN + NLP-based emergency detection for women's safety.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;