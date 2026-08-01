import './HeroSection.css';
export default function HeroSection({ title, description, imageSrc }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{description}</p>
        <button className="btn-primary">Explorar Proyecto</button>
      </div>
      <div className="hero-image-container">
        <img src={imageSrc} alt="Ilustración principal" className="hero-img" />
      </div>
    </section>
  );
}