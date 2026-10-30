import { Link } from 'react-router-dom';
import '../styles/Hero.css';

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
            <Link to="/contact" className="btn-primary">Let&rsquo;s talk</Link>
            <Link to="/work" className="btn-ghost">See my work</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
