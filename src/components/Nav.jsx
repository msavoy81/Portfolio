import '../styles/Nav.css';

export default function Nav() {
  return (
    <header className="nav on-dark">
      <nav className="nav-inner" aria-label="Primary">
        <a className="nav-name" href="#top">Michael Savoy</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
