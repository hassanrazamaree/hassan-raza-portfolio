import { useEffect, useRef } from "react";
import "./services-skills.css";

/*
 * Honest skill levels — no fake percentage bars.
 * Each level says what the skill has actually been used for.
 */
const SKILLS = [
  {
    name: "React",
    level: "Shipped projects",
    detail: "Dashboards, HUD interfaces & this portfolio",
    mark: "Re",
  },
  {
    name: "AI / LLM Integration",
    level: "Built & deployed",
    detail: "Groq & Gemini chatbots, agents, voice assistants",
    mark: "AI",
  },
  {
    name: "Flutter",
    level: "App builds",
    detail: "Cross-platform Android & iOS apps",
    mark: "Fl",
  },
  {
    name: "Python",
    level: "Automation projects",
    detail: "Scripts, data handling & backend tools",
    mark: "Py",
  },
  {
    name: "JavaScript",
    level: "Daily driver",
    detail: "Interactive UIs and web app logic",
    mark: "JS",
  },
  {
    name: "HTML / CSS",
    level: "Pixel-clean layouts",
    detail: "Responsive, mobile-first design",
    mark: "</>",
  },
  {
    name: "Git & GitHub",
    level: "Regular workflow",
    detail: "Version control on every project",
    mark: "Git",
  },
  {
    name: "WordPress",
    level: "Hands-on builds",
    detail: "Business sites, themes & customization",
    mark: "WP",
  },
];

const STACK = [
  "React",
  "Flutter",
  "Python",
  "Groq",
  "Gemini",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Git",
  "GitHub",
  "WordPress",
  "REST APIs",
];

export default function Skills() {
  const sectionRef = useRef(null);

  /* Reveal-on-scroll */
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const items = root.querySelectorAll(".ss-reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("ss-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ss-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="ss-section ss-skills" id="skills" ref={sectionRef}>
      <div className="ss-glow ss-glow--skills" aria-hidden="true" />
      <div className="ss-container">
        <header className="ss-head ss-reveal">
          <p className="ss-eyebrow">
            <span className="ss-eyebrow-line" aria-hidden="true" />
            My Toolkit
          </p>
          <h2 className="ss-title">
            Skills, <span className="ss-grad">honestly rated</span>
          </h2>
          <p className="ss-subtitle">
            No inflated percentages — each skill below is labelled by what
            I've actually built with it.
          </p>
        </header>

        <div className="ss-skills-grid">
          {SKILLS.map((skill, i) => (
            <article
              key={skill.name}
              className="ss-skill ss-reveal"
              style={{ "--ss-delay": `${i * 70}ms` }}
            >
              <span className="ss-skill-mark" aria-hidden="true">
                {skill.mark}
              </span>
              <div className="ss-skill-body">
                <div className="ss-skill-row">
                  <h3 className="ss-skill-name">{skill.name}</h3>
                  <span className="ss-skill-level">{skill.level}</span>
                </div>
                <p className="ss-skill-detail">{skill.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="ss-stack ss-reveal">
          <span className="ss-stack-label">Working with</span>
          <ul className="ss-chips">
            {STACK.map((item) => (
              <li key={item} className="ss-chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
