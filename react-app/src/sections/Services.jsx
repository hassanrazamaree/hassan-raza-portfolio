import { useEffect, useRef } from "react";
import "./services-skills.css";

/* Lucide-style inline SVG icons (stroke, 24x24) — no emoji, no icon lib needed */
const iconProps = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const GlobeIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

const BotIcon = () => (
  <svg {...iconProps}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </svg>
);

const WorkflowIcon = () => (
  <svg {...iconProps}>
    <rect width="8" height="8" x="3" y="3" rx="2" />
    <path d="M7 11v4a2 2 0 0 0 2 2h4" />
    <rect width="8" height="8" x="13" y="13" rx="2" />
  </svg>
);

const SmartphoneIcon = () => (
  <svg {...iconProps}>
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);

const ArrowIcon = () => (
  <svg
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
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

const SERVICES = [
  {
    id: "business-websites",
    number: "01",
    icon: <GlobeIcon />,
    title: "Business Websites",
    description:
      "Fast, modern websites for shops and small businesses — clean design, mobile-first layout, and clear calls to action that turn visitors into customers.",
    points: ["Responsive design", "WhatsApp / contact integration", "Basic SEO setup"],
  },
  {
    id: "ai-chatbots",
    number: "02",
    icon: <BotIcon />,
    title: "AI Chatbots",
    description:
      "Custom AI chatbots powered by Groq and Gemini that answer customer questions instantly, in your business's own words — embedded right into your website.",
    points: ["Trained on your business info", "24/7 instant replies", "Website embed"],
  },
  {
    id: "python-automation",
    number: "03",
    icon: <WorkflowIcon />,
    title: "Python Automation",
    description:
      "Scripts that take repetitive work off your hands — data entry, file handling, reports, and routine tasks done automatically, accurately, and on time.",
    points: ["Data & file automation", "Reports and spreadsheets", "Custom scripts"],
  },
  {
    id: "flutter-apps",
    number: "04",
    icon: <SmartphoneIcon />,
    title: "Flutter Apps",
    description:
      "Cross-platform mobile apps from a single codebase — smooth UI, native feel on both Android and iOS, built around what your users actually need.",
    points: ["Android + iOS, one codebase", "Clean, modern UI", "API integration"],
  },
];

export default function Services() {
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

  /* Cursor-follow glow on cards */
  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--ss-mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--ss-my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="ss-section ss-services" id="services" ref={sectionRef}>
      <div className="ss-glow ss-glow--services" aria-hidden="true" />
      <div className="ss-container">
        <header className="ss-head ss-reveal">
          <p className="ss-eyebrow">
            <span className="ss-eyebrow-line" aria-hidden="true" />
            What I Do
          </p>
          <h2 className="ss-title">
            Services that <span className="ss-grad">ship real products</span>
          </h2>
          <p className="ss-subtitle">
            I build with AI, but I own the decisions and the quality — every
            project is planned, built, and checked by me before it reaches you.
          </p>
        </header>

        <div className="ss-services-grid">
          {SERVICES.map((service, i) => (
            <article
              key={service.id}
              className="ss-card ss-reveal"
              style={{ "--ss-delay": `${i * 90}ms` }}
              onMouseMove={handleMove}
            >
              <div className="ss-card-top">
                <span className="ss-icon">{service.icon}</span>
                <span className="ss-number" aria-hidden="true">
                  {service.number}
                </span>
              </div>
              <h3 className="ss-card-title">{service.title}</h3>
              <p className="ss-card-text">{service.description}</p>
              <ul className="ss-points">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a className="ss-card-link" href="#contact">
                Start a project <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
