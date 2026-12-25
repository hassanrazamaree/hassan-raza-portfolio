import { useEffect, useRef } from 'react';
import './education-contact.css';

/* Reveal-on-scroll: adds .ec-in to .ec-reveal children when they enter view */
function useReveal(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.ec-reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('ec-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ec-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}

const GradCapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 9 12 4 2 9l10 5 10-5Z" />
    <path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" />
    <path d="M22 9v5" />
  </svg>
);

const BadgeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="9" r="6" />
    <path d="m9.5 9 2 2 3.5-3.5" />
    <path d="m8.5 14-2 7 5.5-3 5.5 3-2-7" />
  </svg>
);

const SparkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    <circle cx="12" cy="12" r="3.2" />
  </svg>
);

const education = [
  {
    icon: <GradCapIcon />,
    period: 'Final Year · Expected 2027',
    title: 'BS Information Technology',
    place: 'Shaheed Benazir Bhutto University (SBBU), Nawabshah',
    text: 'Final-year BSIT student building real products alongside my degree — turning classroom concepts into shipped websites, chatbots and apps.',
    tags: ['BSIT', 'SBBU Nawabshah', 'Class of 2027'],
  },
  {
    icon: <BadgeIcon />,
    period: 'Certified',
    title: 'PITP Certification',
    place: 'Peoples Information Technology Programme',
    text: 'Industry-focused IT training certification that strengthened my practical, job-ready development skills.',
    tags: ['PITP', 'IT Training', 'Certified'],
  },
];

const services = [
  'Business Websites',
  'AI Chatbots',
  'Python Automation',
  'Flutter Apps',
];

export default function Education() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section className="ec-section ec-education" id="education" ref={ref}>
      <div className="ec-orb ec-orb--a" aria-hidden="true" />
      <div className="ec-orb ec-orb--b" aria-hidden="true" />

      <div className="ec-wrap">
        <header className="ec-head ec-reveal">
          <p className="ec-eyebrow">
            <span className="ec-eyebrow-line" aria-hidden="true" />
            Education &amp; Experience
          </p>
          <h2 className="ec-title">
            Learning, Building, <span className="ec-grad">Shipping.</span>
          </h2>
          <p className="ec-sub">
            A final-year IT student who already builds like a product team —
            with AI as my leverage and quality as my responsibility.
          </p>
        </header>

        <div className="ec-grid">
          {/* ------- Education column ------- */}
          <div className="ec-col">
            <h3 className="ec-col-title ec-reveal">
              <span className="ec-col-dot" aria-hidden="true" /> Education
            </h3>
            <div className="ec-timeline">
              {education.map((item, i) => (
                <article
                  className="ec-card ec-reveal"
                  style={{ '--ec-delay': `${i * 0.12}s` }}
                  key={item.title}
                >
                  <span className="ec-card-glow" aria-hidden="true" />
                  <div className="ec-card-top">
                    <span className="ec-icon">{item.icon}</span>
                    <span className="ec-period">{item.period}</span>
                  </div>
                  <h4 className="ec-card-title">{item.title}</h4>
                  <p className="ec-card-place">{item.place}</p>
                  <p className="ec-card-text">{item.text}</p>
                  <ul className="ec-tags">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* ------- Experience column ------- */}
          <div className="ec-col">
            <h3 className="ec-col-title ec-reveal">
              <span className="ec-col-dot ec-col-dot--pink" aria-hidden="true" /> Experience
            </h3>
            <div className="ec-timeline">
              <article className="ec-card ec-card--hero ec-reveal" style={{ '--ec-delay': '0.08s' }}>
                <span className="ec-card-glow" aria-hidden="true" />
                <div className="ec-card-top">
                  <span className="ec-icon ec-icon--pink">
                    <SparkIcon />
                  </span>
                  <span className="ec-period ec-period--live">
                    <span className="ec-live-dot" aria-hidden="true" /> Available for Work
                  </span>
                </div>
                <h4 className="ec-card-title">AI Product Builder</h4>
                <p className="ec-card-place">Freelance · Nawabshah, Pakistan — working worldwide</p>
                <p className="ec-card-text">
                  I build with AI and own the decisions and the quality.
                  From the first idea to the final launch, every product is
                  planned, checked and polished by me — fast to ship,
                  built to last.
                </p>
                <p className="ec-services-label">What I build for clients</p>
                <ul className="ec-tags ec-tags--services">
                  {services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </article>

              <article className="ec-card ec-reveal" style={{ '--ec-delay': '0.2s' }}>
                <span className="ec-card-glow" aria-hidden="true" />
                <div className="ec-card-top">
                  <span className="ec-icon">
                    <BadgeIcon />
                  </span>
                  <span className="ec-period">How I Work</span>
                </div>
                <h4 className="ec-card-title">Decisions Mine, Speed AI-Powered</h4>
                <p className="ec-card-text">
                  AI gives me the speed of a whole team; I keep full control
                  of scope, design and quality — so you get a premium
                  product without the premium agency timeline.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
