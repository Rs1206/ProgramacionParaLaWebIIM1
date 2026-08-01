import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import heroImage from './assets/rrr.png';
import heroImg from './assets/Reciclar.jpg';
import './App.css';

export default function App() {
  const projectName = "EcoConnect";
  const projectDescription = "Plataforma web diseñada para conectar iniciativas locales de reciclaje con ciudadanos comprometidos con el medio ambiente.";
  const technologies = ["Clasificación Óptica por Inteligencia Artificial y Visión Computacional", "Reciclaje Químico (Pirólisis y Despolimerización)", "Contenedores Inteligentes y Redes IoT (Internet de las Cosas)", "Robótica Colaborativa (Cobots) de Reciclaje"];

  return (
    <div className="app-container">
      <Header projectName={projectName} />
      <Sidebar techStack={technologies} />
      <main className="main-content">
        <HeroSection 
          title="Soluciones Sostenibles para tu Ciudad"
          description={projectDescription}
          imageSrc={heroImage}
          hoverImageSrc={heroImg}
        />
      </main>
      <footer className="footer">
        <p>© 2026 {projectName} - Proyecto Integrador WEB II</p>
      </footer>
    </div>
  );
}