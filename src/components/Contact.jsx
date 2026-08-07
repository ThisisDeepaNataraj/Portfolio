import { useState } from "react";

function Contact() {
  const [emailOpen, setEmailOpen] = useState(false);
  const [formMsg, setFormMsg] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    const data = new FormData(e.target);
    try {
      const response = await fetch("https://formspree.io/f/myknnbwn", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        setFormMsg("✓ Message sent! I will get back to you within 24 hours.");
        e.target.reset();
      } else {
        setFormMsg("✗ Something went wrong. Please email me directly.");
      }
    } catch {
      setFormMsg("✗ Something went wrong. Please email me directly.");
    }
    setSending(false);
    setTimeout(() => setFormMsg(""), 5000);
  }

  return (
    <section className="section" id="contact">
      <div className="contact-layout fade-in">
        <div>
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">
            Open to<br />
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>opportunities</em>
          </h2>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.85", color: "#c4cbd4", marginBottom: "2.5rem" }}>
            I am currently seeking full-time roles in frontend, full-stack, or AI/ML 
            development. If you have an opening, a project in mind, or simply wish 
            to connect, I would love to hear from you.
          </p>
          <div className="contact-info">
            <div className="email-dropdown">
              <button
                type="button"
                className="contact-item email-toggle"
                onClick={() => setEmailOpen(!emailOpen)}
              >
                <span className="contact-icon">✉</span>
                <span className="contact-detail">Email me ▾</span>
              </button>
              {emailOpen && (
                <div className="email-dropdown-menu open">
                  <a href="mailto:thisisdeepanataraj@gmail.com" className="email-option">
                    thisisdeepanataraj@gmail.com
                  </a>
                  <a href="mailto:deepanataraj8221@gmail.com" className="email-option">
                    deepanataraj8221@gmail.com
                  </a>
                </div>
              )}
            </div>
            <div className="contact-item" style={{ cursor: "default" }}>
              <span className="contact-icon">📍</span>
              <span className="contact-detail">Erode, Tamil Nadu · Open to relocation</span>
            </div>
          </div>
          <div className="social-row">
            <a href="https://www.linkedin.com/in/deepa-nataraj-958170279/" target="_blank" rel="noreferrer" className="social-btn">LinkedIn</a>
            <a href="https://github.com/ThisisDeepaNataraj" target="_blank" rel="noreferrer" className="social-btn">GitHub</a>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input type="text" name="Name" className="form-input" placeholder="Full name" required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" name="Email" className="form-input" placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input type="text" name="Purpose" className="form-input" placeholder="Job opportunity · Project · Collaboration" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-input" name="Message" rows="6" placeholder="Tell me about the opportunity..." required></textarea>
            </div>
            <br />
            <button type="submit" className="btn-primary" disabled={sending}>
              {sending ? "Sending..." : "Send Message →"}
            </button>
            {formMsg && (
              <p style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.75rem", color: "var(--accent)", marginTop: "0.8rem" }}>
                {formMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;