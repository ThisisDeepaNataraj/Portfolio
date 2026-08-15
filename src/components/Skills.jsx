import { useState, useEffect, useRef } from "react";

function SkillWaterBar({ name, percent }) {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="skill-water-item" ref={ref}>
      <span className="skill-water-name">
        {name}
      </span>

      <div className="skill-rating">
        <div className="skill-water-track">
          <div
            className={`skill-water-fill ${
              animate ? "animate" : ""
            }`}
            style={{
              "--fill-width": `${percent}%`,
            }}
          />
        </div>

        <span className="skill-water-percent">
          {percent}%
        </span>
      </div>
    </div>
  );
}

function Skills() {
  const [activeGroup, setActiveGroup] = useState(null);

  const skillGroups = [
    {
      category: "Frontend",
      theme: "frontend",
      description: "Building responsive and interactive web interfaces",
      skills: [
        { name: "HTML5", percent: 90 },
        { name: "CSS3", percent: 88 },
        { name: "JavaScript", percent: 80 },
        { name: "React.js", percent: 75 },
        { name: "Responsive Design", percent: 88 },
      ],
    },
    {
      category: "Backend & Database",
      theme: "backend",
      description: "Developing backend logic and working with databases",
      skills: [
        { name: "Python", percent: 78 },
        { name: "Django", percent: 75 },
        { name: "MySQL", percent: 72 },
        { name: "SQL", percent: 70 },
      ],
    },
    {
      category: "Tools & Workflow",
      theme: "tools",
      description: "Tools I use for development and project workflow",
      skills: [
        { name: "Git", percent: 80 },
        { name: "GitHub", percent: 82 },
        { name: "VS Code", percent: 90 },
        { name: "Android Studio", percent: 70 },
      ],
    },
    {
      category: "Testing",
      theme: "testing",
      description: "Testing and automation tools",
      skills: [
        { name: "Selenium", percent: 72 },
        { name: "Maven", percent: 70 },
        { name: "Automation Testing", percent: 73 },
      ],
    },
  ];

  return (
    <section className="section" id="skills">
      <div className="fade-in">

        <div className="section-label">What I work with</div>

        <h2 className="section-title">
          Skills & Technologies
        </h2>

        <p className="skills-intro">
          I work across the full stack — from building responsive UIs with
          React to developing backend systems with Django and Python. I also
          have hands-on experience in testing through Selenium automation.
        </p>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (
            <div
              key={group.category}
              className={`skill-group ${group.theme} ${
                activeGroup === index ? "active" : ""
              }`}
              onClick={() =>
                setActiveGroup(
                  activeGroup === index ? null : index
                )
              }
            >

              {/* CATEGORY HEADER */}
              <div className="skill-group-header">
                <div>
                  <h3>{group.category}</h3>

                  <p className="skill-group-description">
                    {group.description}
                  </p>
                </div>

                <span className="skill-expand-icon">
                  +
                </span>
              </div>


              {/* SKILLS */}
              <div className="skill-group-content">

                {group.skills.map((skill) => (
                  <SkillWaterBar
                    key={skill.name}
                    name={skill.name}
                    percent={skill.percent}
                  />
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;