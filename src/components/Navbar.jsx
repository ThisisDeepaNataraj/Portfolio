function Navbar() {
  return (
    <nav>
      <a href="#home" className="nav-logo">Deepa <em>Nataraj</em></a>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#contact" className="nav-hire">Hire Me</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;