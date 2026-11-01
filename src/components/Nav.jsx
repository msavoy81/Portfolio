import { Link } from 'react-router-dom';
import '../styles/Nav.css';

export default function Nav() {
  return (
    <header className="nav on-dark">
      <nav className="nav-inner" aria-label="Primary">
        <Link className="nav-name" to="/">Michael Savoy</Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/work">Work</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
