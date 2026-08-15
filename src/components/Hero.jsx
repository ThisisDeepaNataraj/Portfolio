function Hero() {
  return (
    <section className="section" id="home">
      <div>
        <div className="hero-tag">Available for Opportunities</div>

        <h1 className="hero-name">
          <span className="hero-name-animate">Deepa</span>
          <br />
          <em className="hero-name-animate">Nataraj</em>
        </h1>

        <p className="hero-role">
          Full Stack Developer · <span>Nandha College of Technology, Erode</span>
        </p>

        <p className="hero-desc">
          Full Stack Developer passionate about building clean, responsive,
          and end-to-end web applications using modern technologies.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            View My Work
          </a>

          <a
            href="./Deepa_N_FullStackDeveloper_Resume.pdf"
            download
            className="btn-outline"
          >
            Download My Resume
          </a>
        </div>
      </div>

      <div className="hero-right">
        <img
          src="/Portfolio/Illustration.png"
          alt="developer illustration"
        />
      </div>
    </section>
  );
}

export default Hero;