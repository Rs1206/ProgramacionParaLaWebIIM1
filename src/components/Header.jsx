import './Header.css';
export default function Header({ projectName }) {
  return (
    <header className="header">
      <div className="logo">⚡ {projectName}</div>
      <nav className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  );
}