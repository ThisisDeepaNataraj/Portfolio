function About() {
  return (
    <section className="section" id="about">
      <div className="about-grid fade-in">
        <div className="about-text">
          <div className="section-label">About Me</div>
          <h2 className="section-title">
            Building things<br />that <em style={{fontStyle:"italic", color:"var(--accent)"}}>matter</em>
          </h2>
          <p>I'm a B.Tech Information Technology graduate (2026) from Nandha College of Technology, Erode. My interest in tech started with curiosity about how interfaces are built — and turned into a passion for crafting clean, user-first digital experiences.</p>
          <p>From building an AI-powered women safety app published in IEEE Xplore and presented at NIT, to developing a full-stack e-commerce platform during my internship at Gateway Software Solutions — I love turning ideas into real, working software.</p>
          <p>I'm a quick learner who enjoys working across the stack. Whether it's a pixel-perfect UI or a Python backend, I bring the same care and attention to everything I build.</p>
          <div style={{marginTop:"2.5rem"}}>
            <a href="/my-portfolio/Deepa_N_FullStackDeveloper_Resume.pdf" target="_blank" rel="noreferrer" className="btn-primary">View My Resume</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;