import "./hero-about.css";

const HIGHLIGHTS = [
  {
    icon: "🎓",
    title: "Education",
    heading: "BSIT — Final Year",
    text: "SBBU, Nawabshah. Degree expected in 2027.",
  },
  {
    icon: "✦",
    title: "Certification",
    heading: "PITP Certification",
    text: "Holds a PITP certification.",
  },
  {
    icon: "</>",
    title: "What I Build",
    heading: "Web, AI & Mobile",
    text: "Business websites, AI chatbots, Python automation and Flutter apps.",
  },
  {
    icon: "◎",
    title: "Based In",
    heading: "Nawabshah, Sindh",
    text: "Based in Nawabshah, Sindh, Pakistan — working with clients remotely.",
  },
];

const FACTS = [
  { label: "Name", value: "Hassan Raza" },
  { label: "Role", value: "AI Product Builder" },
  { label: "Location", value: "Nawabshah, Sindh, Pakistan" },
  { label: "Education", value: "BSIT Final Year, SBBU Nawabshah (expected 2027)" },
  { label: "Certification", value: "PITP" },
];

export default function About() {
  return (
    <section className="ha-about" id="about" aria-label="About Hassan Raza">
      <div className="ha-about-bg" aria-hidden="true">
        <span className="ha-orb ha-orb-about" />
      </div>

      <div className="ha-about-inner">
        <header className="ha-about-head">
          <p className="ha-section-eyebrow">
            About Me <span className="ha-eyebrow-line" aria-hidden="true" />
          </p>
          <h2 className="ha-section-title">
            Building practical <span className="ha-gradient-text">AI products</span>,
            <br />
            from Nawabshah to the web.
          </h2>
        </header>

        <div className="ha-about-layout">
          <div className="ha-about-copy ha-glass-card">
            <p>
              I&apos;m <strong>Hassan Raza</strong>, an AI Product Builder from
              Nawabshah, Sindh, Pakistan. I build business websites, AI
              chatbots, Python automation tools and Flutter apps — products
              that solve a real problem for the person using them.
            </p>
            <p>
              I&apos;m in the final year of my BSIT at SBBU, Nawabshah, with
              my degree expected in 2027,
              and I hold a PITP certification. Alongside my studies, I take
              on freelance work and keep shipping small, useful products.
            </p>
            <p>
              Have a website, chatbot or automation idea in mind? Let&apos;s
              talk about what you need — clearly, honestly, and without
              overpromising.
            </p>

            <div className="ha-about-actions">
              <a
                className="ha-btn ha-btn-primary"
                href="mailto:786hassanmaree@gmail.com?subject=Project%20Inquiry%20—%20Hassan%20Raza"
              >
                Hire Me <span className="ha-btn-arrow" aria-hidden="true">→</span>
              </a>
              <a
                className="ha-btn ha-btn-ghost"
                href="./Hassan-Raza-CV-Latest.pdf"
                download
              >
                <span aria-hidden="true">↓</span> Download CV
              </a>
            </div>
          </div>

          <aside className="ha-about-facts ha-glass-card" aria-label="Quick facts">
            <h3 className="ha-facts-title">Quick Facts</h3>
            <dl className="ha-facts-list">
              {FACTS.map((fact) => (
                <div key={fact.label} className="ha-fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div className="ha-fact">
                <dt>Email</dt>
                <dd>
                  <a href="mailto:786hassanmaree@gmail.com">
                    786hassanmaree@gmail.com
                  </a>
                </dd>
              </div>
              <div className="ha-fact">
                <dt>Phone / WhatsApp</dt>
                <dd>
                  <a href="https://wa.me/923000321459" target="_blank" rel="noreferrer">
                    +92 300 0321459
                  </a>
                </dd>
              </div>
              <div className="ha-fact">
                <dt>GitHub</dt>
                <dd>
                  <a
                    href="https://github.com/hassanrazamaree"
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/hassanrazamaree
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <ul className="ha-highlight-grid" aria-label="Highlights">
          {HIGHLIGHTS.map((item) => (
            <li key={item.title} className="ha-highlight-card ha-glass-card">
              <span className="ha-highlight-icon" aria-hidden="true">
                {item.icon}
              </span>
              <p className="ha-highlight-label">{item.title}</p>
              <h3>{item.heading}</h3>
              <p className="ha-highlight-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
