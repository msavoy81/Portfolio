import { Link, NavLink } from 'react-router-dom';
import '../styles/Nav.css';

export default function Nav() {
  return (
    <header className="nav on-dark">
      <nav className="nav-inner" aria-label="Primary">
        <Link className="nav-name" to="/">Michael Savoy</Link>
        <ul className="nav-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/work">Work</NavLink></li>
          <li><NavLink to="/projects">Projects</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
