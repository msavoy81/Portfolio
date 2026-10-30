import '../styles/Contact.css';

const links = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/savoymichael' },
  { label: 'GitHub', href: 'https://github.com/msavoy81' },
];

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="section-inner">
        <p className="section-label">Contact</p>
        <h2 className="contact-title" id="contact-title">Let&rsquo;s work together.</h2>
        <p className="contact-sub">If you&rsquo;re building something hard and need a trusted partner on the talent side, I&rsquo;d like to hear about it.</p>
        <a href="mailto:Savoy.Mike@gmail.com" className="contact-email">Savoy.Mike@gmail.com</a>
        <div className="contact-links">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="contact-link">{l.label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
