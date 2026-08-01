import './Sidebar.css';
export default function Sidebar({ techStack }) {
  return (
    <aside className="sidebar">
      <h3>Tecnologías</h3>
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