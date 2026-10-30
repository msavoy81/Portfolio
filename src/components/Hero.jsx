import '../styles/Hero.css';

const stats = [
  { num: '20', label: 'years in technical talent' },
  { num: '95%', label: 'offer acceptance rate' },
  { num: '$1M+', label: 'agency fees eliminated' },
  { num: 'MBA', label: 'AI & Consulting, Babson' },
];

export default function Hero() {
  return (
    <section className="hero on-dark" aria-label="Introduction">
      <div className="hero-inner">
        <div className="hero-photo">
          <img src="/headshot.jpg" alt="Portrait of Michael Savoy" width="180" height="180" />
        </div>
        <div className="hero-text">
          <p className="hero-tag">Boston, MA · Available for consulting</p>
          <h1 className="hero-headline">Trusted talent consultant, partner, and problem solver.</h1>
          <p className="hero-sub">I help senior leaders build and scale teams through digital transformation, high growth, and the moments that define their company.</p>
          <div className="hero-ctas">
            <a href="#contact" className="btn-primary">Let&rsquo;s talk</a>
            <a href="#work" className="btn-ghost">See my work</a>
          </div>
          <div className="hero-stats">
            {stats.map((s) => (
              <div key={s.num}>
                <div className="hero-stat-num">{s.num}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
