import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="logo">ShantalMS</div>

      <ul className="links">
        <li><a href="#about">Sobre mí</a></li>
        <li><a href="#projects">Proyectos</a></li>
        <li><a href="#contact">Contacto</a></li>
      </ul>

      <button id="theme-toggle" className="theme-btn">🌙</button>
    </nav>
  );
}
