import { useState } from "react";
import "./hero-about.css";

const SERVICES = [
  "Business Websites",
  "AI Chatbots",
  "Python Automation",
  "Flutter Apps",
];

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);
  const profileSrc = `${import.meta.env.BASE_URL}profile.jpg`;

  return (
    <section className="ha-hero" id="home" aria-label="Hassan Raza — AI Product Builder">
      <div className="ha-hero-bg" aria-hidden="true">
        <span className="ha-orb ha-orb-1" />
        <span className="ha-orb ha-orb-2" />
        <span className="ha-orb ha-orb-3" />
        <span className="ha-hero-grid" />
        <span className="ha-hero-ring" />
      </div>

      <div className="ha-hero-inner">
        <div className="ha-hero-copy">
          <p className="ha-availability ha-reveal" style={{ "--ha-delay": "0ms" }}>
            <span className="ha-availability-dot" aria-hidden="true" />
            Available for Freelance &amp; Projects
          </p>

          <p className="ha-eyebrow ha-reveal" style={{ "--ha-delay": "80ms" }}>
            AI Product Builder
            <span className="ha-eyebrow-line" aria-hidden="true" />
            Nawabshah, Sindh, Pakistan
          </p>

          <h1 className="ha-hero-title ha-reveal" style={{ "--ha-delay": "160ms" }}>
            <span className="ha-hero-title-solid">HASSAN</span>
            <span className="ha-hero-title-gradient">RAZA</span>
          </h1>

          <p className="ha-hero-tagline ha-reveal" style={{ "--ha-delay": "260ms" }}>
            I Build <em>AI</em> Products<span className="ha-hero-tagline-dot">.</span>
          </p>

          <p className="ha-hero-sub ha-reveal" style={{ "--ha-delay": "340ms" }}>
            Business Websites, AI Chatbots, Python Automation and Flutter
            Apps — practical products, built clean and made to be used.
          </p>

          <ul className="ha-service-chips ha-reveal" style={{ "--ha-delay": "420ms" }} aria-label="Services">
            {SERVICES.map((service) => (
              <li key={service} className="ha-service-chip">
                {service}
              </li>
            ))}
          </ul>

          <div className="ha-hero-actions ha-reveal" style={{ "--ha-delay": "500ms" }}>
            <a
              className="ha-btn ha-btn-primary"
              href="mailto:786hassanmaree@gmail.com?subject=Hiring%20Inquiry%20—%20Hassan%20Raza"
            >
              Hire Me
              <span className="ha-btn-arrow" aria-hidden="true">→</span>
            </a>
            <a
              className="ha-btn ha-btn-ghost"
              href="./Hassan-Raza-CV-Latest.pdf"
              download
            >
              <span aria-hidden="true">↓</span> Download CV
            </a>
            <a
              className="ha-btn ha-btn-ghost"
              href="https://github.com/hassanrazamaree"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="ha-hero-contact ha-reveal" style={{ "--ha-delay": "580ms" }}>
            <a href="mailto:786hassanmaree@gmail.com">786hassanmaree@gmail.com</a>
            <span className="ha-hero-contact-sep" aria-hidden="true" />
            <a href="https://wa.me/923000321459" target="_blank" rel="noreferrer">
              WhatsApp: +92 300 0321459
            </a>
          </div>
        </div>

        <div className="ha-hero-visual ha-reveal" style={{ "--ha-delay": "300ms" }}>
          <div className="ha-photo-arch">
            {photoOk ? (
              <img
                className="ha-photo"
                src={profileSrc}
                alt="Hassan Raza, AI Product Builder from Nawabshah, Sindh, Pakistan"
                width="150"
                height="150"
                onError={() => setPhotoOk(false)}
              />
            ) : (
              <div className="ha-photo-fallback" aria-label="Hassan Raza">
                HR
              </div>
            )}
            <span className="ha-photo-shine" aria-hidden="true" />
          </div>

          <div className="ha-float-card ha-float-card-top">
            <span className="ha-float-icon" aria-hidden="true">✦</span>
            <span>
              <strong>AI Product Builder</strong>
              <small>AI Chatbots • Automation</small>
            </span>
          </div>

          <div className="ha-float-card ha-float-card-left">
            <span className="ha-float-icon" aria-hidden="true">&lt;/&gt;</span>
            <span>
              <strong>Web &amp; Flutter Apps</strong>
              <small>Business Websites • Mobile</small>
            </span>
          </div>

          <div className="ha-float-card ha-float-card-bottom">
            <span className="ha-float-icon" aria-hidden="true">◎</span>
            <span>
              <strong>Nawabshah, Pakistan</strong>
              <small>BSIT Final Year — SBBU</small>
            </span>
          </div>
        </div>
      </div>

      <a className="ha-scroll-cue" href="#about" aria-label="Scroll to About section">
        <span>Scroll to explore</span>
        <span className="ha-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
