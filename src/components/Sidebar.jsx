import './Sidebar.css';
export default function Sidebar({ techStack }) {
  return (
    <aside className="sidebar">
      <h3>Tecnologías enfocadas en el reciclaje y la gestión sostenible de residuos</h3>
      <ul className="tech-list">
        {techStack.map((tech, index) => (
          <li key={index} className="badge">
            {tech}
          </li>
        ))}
      </ul>
    </aside>
  );
}