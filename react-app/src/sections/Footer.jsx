import './education-contact.css';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.93c.58.1.79-.25.79-.55v-2.17c-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.67.41.36.78 1.06 0 2.15-.01 1.55 0 1.75 0 .52 0 .7-.47.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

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

const UpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/hassanrazamaree',
    icon: <GithubIcon />,
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:786hassanmaree@gmail.com',
    icon: <MailIcon />,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/923000321459',
    icon: <WhatsAppIcon />,
    external: true,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="ec-footer">
      <div className="ec-footer-line" aria-hidden="true" />
      <div className="ec-wrap">
        <div className="ec-footer-main">
          <div className="ec-footer-brand">
            <a className="ec-logo" href="#top" aria-label="Hassan Raza — back to top">
              <span className="ec-logo-mark" aria-hidden="true">HR</span>
              <span className="ec-logo-text">
                <strong>HASSAN RAZA</strong>
                <small>AI Product Builder</small>
              </span>
            </a>
            <p className="ec-footer-note">
              Building intelligent products from Nawabshah, Pakistan —
              for clients everywhere.
            </p>
          </div>

          <nav className="ec-footer-nav" aria-label="Footer">
            <p className="ec-footer-heading">Explore</p>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ec-footer-connect">
            <p className="ec-footer-heading">Connect</p>
            <div className="ec-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  className="ec-social"
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  {...(social.external
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <a className="ec-footer-mail" href="mailto:786hassanmaree@gmail.com">
              786hassanmaree@gmail.com
            </a>
            <p className="ec-footer-loc">Nawabshah, Sindh, Pakistan</p>
          </div>
        </div>

        <div className="ec-footer-bottom">
          <p>© {year} Hassan Raza. All rights reserved.</p>
          <p className="ec-footer-made">
            Designed &amp; built with <span className="ec-grad">AI + care</span>
          </p>
          <button
            type="button"
            className="ec-to-top"
            onClick={scrollTop}
            aria-label="Back to top"
          >
            <UpIcon />
          </button>
        </div>
      </div>
    </footer>
  );
}
