import { useEffect, useRef } from "react";
import "./projects.css";

const PROJECTS = [
  {
    id: "medimind",
    title: "MediMind",
    category: "AI Health",
    description:
      "AI health companion web app that helps users understand symptoms and health questions in simple language.",
    tags: ["React", "Groq AI"],
    link: { label: "Live Site", href: "https://medimind-flax.vercel.app" },
    accent: "violet",
    glyph: "M",
  },
  {
    id: "jarvis",
    title: "Jarvis",
    category: "AI Assistant",
    description:
      "Cinematic Iron Man style AI assistant with a Three.js HUD interface and voice interaction.",
    tags: ["React", "Three.js", "Voice"],
    link: { label: "GitHub", href: "https://github.com/hassanrazamaree" },
    accent: "cyan",
    glyph: "J",
  },
  {
    id: "xeditor",
    title: "XEditor",
    category: "AI Tool",
    description:
      "Cursor-like AI code editor built as a desktop app, focused on fast editing with AI assistance.",
    tags: ["React", "Electron", "AI"],
    link: null,
    status: "Private repo",
    accent: "indigo",
    glyph: "</>",
  },
  {
    id: "flame-house",
    title: "Flame House",
    category: "Web Design",
    description:
      "Restaurant website with four design variants and a complete 39-item menu, built to look premium on mobile.",
    tags: ["Responsive", "4 Designs", "39-Item Menu"],
    link: { label: "Live Site", href: "https://flamehouse786.netlify.app" },
    accent: "rose",
    glyph: "F",
  },
  {
    id: "hassanfx-journal",
    title: "HassanFX Journal",
    category: "Trading Tool",
    description:
      "Trading journal dashboard tracking five strategies with discipline scoring and a built-in news calendar.",
    tags: ["Dashboard", "5 Strategies", "News Calendar"],
    link: {
      label: "Live Site",
      href: "https://hassanrazamaree.github.io/hassan-fx-journal/",
    },
    accent: "fuchsia",
    glyph: "FX",
  },
  {
    id: "ai-anemia-detection",
    title: "AI Anemia Detection",
    category: "Final Year Project",
    description:
      "Flutter app with a PyTorch model that estimates hemoglobin level from a fingernail image — no blood test needed.",
    tags: ["Flutter", "PyTorch"],
    link: null,
    status: "University FYP",
    accent: "purple",
    glyph: "A",
  },
];

function ArrowIcon() {
  return (
    <svg
      className="pr-arrow-icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function ProjectCard({ project, index }) {
  const { title, category, description, tags, link, status, accent, glyph } =
    project;

  return (
    <article
      className={`pr-card pr-reveal pr-accent-${accent}`}
      style={{ "--pr-delay": `${index * 90}ms` }}
    >
      <div className="pr-visual" aria-hidden="true">
        <span className="pr-visual-glow" />
        <span className="pr-visual-grid" />
        <span className="pr-visual-glyph">{glyph}</span>
        <span className="pr-category">{category}</span>
        {link ? (
          <span className="pr-visual-arrow">
            <ArrowIcon />
          </span>
        ) : null}
      </div>

      <div className="pr-body">
        <h3 className="pr-title">{title}</h3>
        <p className="pr-description">{description}</p>

        <ul className="pr-tags" aria-label={`${title} technologies`}>
          {tags.map((tag) => (
            <li key={tag} className="pr-tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="pr-footer">
          {link ? (
            <a
              className="pr-link"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} — ${link.label} (opens in new tab)`}
            >
              <span>{link.label}</span>
              <ArrowIcon />
            </a>
          ) : (
            <span className="pr-status">{status}</span>
          )}
          <span className="pr-dot" aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;

    const items = root.querySelectorAll(".pr-reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("pr-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pr-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="pr-section" id="projects" ref={sectionRef}>
      <span className="pr-bg-glow pr-bg-glow-left" aria-hidden="true" />
      <span className="pr-bg-glow pr-bg-glow-right" aria-hidden="true" />

      <div className="pr-container">
        <header className="pr-header pr-reveal">
          <div className="pr-header-text">
            <p className="pr-eyebrow">
              Selected Work <span className="pr-eyebrow-line" aria-hidden="true" />
            </p>
            <h2 className="pr-heading">
              Featured <span className="pr-heading-gradient">Projects</span>
            </h2>
          </div>
          <p className="pr-header-note">
            Real products I have designed and built — AI apps, tools and
            websites that are live and in use.
          </p>
        </header>

        <div className="pr-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
