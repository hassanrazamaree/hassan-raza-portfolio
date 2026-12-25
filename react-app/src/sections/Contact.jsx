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

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.93C21.94 6.45 17.5 2 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 1 1 6.98 3.86Zm4.52-6.14c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.93c.58.1.79-.25.79-.55v-2.17c-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.67.41.36.78 1.06 0 2.15-.01 1.55 0 1.75 0 .52 0 .7-.47.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.8" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
  </svg>
);

const EMAIL = '786hassanmaree@gmail.com';
const WHATSAPP = 'https://wa.me/923000321459';

const channels = [
  {
    icon: <MailIcon />,
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: <PhoneIcon />,
    label: 'Phone / WhatsApp',
    value: '+92 300 0321459',
    href: WHATSAPP,
    external: true,
  },
  {
    icon: <GithubIcon />,
    label: 'GitHub',
    value: 'github.com/hassanrazamaree',
    href: 'https://github.com/hassanrazamaree',
    external: true,
  },
  {
    icon: <PinIcon />,
    label: 'Location',
    value: 'Nawabshah, Sindh, Pakistan',
    href: null,
  },
];

export default function Contact() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section className="ec-section ec-contact" id="contact" ref={ref}>
      <div className="ec-orb ec-orb--c" aria-hidden="true" />
      <div className="ec-orb ec-orb--d" aria-hidden="true" />

      <div className="ec-wrap">
        <div className="ec-contact-panel ec-reveal">
          <span className="ec-panel-shine" aria-hidden="true" />

          <p className="ec-eyebrow ec-eyebrow--center">
            <span className="ec-eyebrow-line" aria-hidden="true" />
            Contact
            <span className="ec-eyebrow-line" aria-hidden="true" />
          </p>

          <h2 className="ec-contact-title">
            Let&rsquo;s Build Something
            <span className="ec-grad"> Intelligent Together.</span>
          </h2>

          <p className="ec-contact-sub">
            Have an idea for a website, an AI chatbot or an app?
            Tell me about it — I usually reply within a day.
          </p>

          <div className="ec-cta-row">
            <a
              className="ec-btn ec-btn--primary"
              href={`mailto:${EMAIL}?subject=${encodeURIComponent('Project inquiry — Hassan Raza portfolio')}`}
            >
              <MailIcon />
              Hire Me by Email
              <span className="ec-btn-arrow"><ArrowIcon /></span>
            </a>
            <a
              className="ec-btn ec-btn--whatsapp"
              href={`${WHATSAPP}?text=${encodeURIComponent('Assalam-o-Alaikum Hassan, I saw your portfolio and I have a project in mind.')}`}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
            <a
              className="ec-btn ec-btn--ghost"
              href="./Hassan-Raza-CV-Latest.pdf"
              download
            >
              <DownloadIcon />
              Download CV
            </a>
          </div>

          <div className="ec-channels">
            {channels.map((channel, i) => {
              const inner = (
                <>
                  <span className="ec-channel-icon">{channel.icon}</span>
                  <span className="ec-channel-body">
                    <span className="ec-channel-label">{channel.label}</span>
                    <span className="ec-channel-value">{channel.value}</span>
                  </span>
                  {channel.href && (
                    <span className="ec-channel-arrow"><ArrowIcon /></span>
                  )}
                </>
              );
              const style = { '--ec-delay': `${0.1 + i * 0.09}s` };
              return channel.href ? (
                <a
                  className="ec-channel ec-reveal"
                  style={style}
                  key={channel.label}
                  href={channel.href}
                  {...(channel.external
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                >
                  {inner}
                </a>
              ) : (
                <div className="ec-channel ec-reveal" style={style} key={channel.label}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
