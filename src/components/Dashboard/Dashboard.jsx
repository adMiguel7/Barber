import "./Dashboard.css";
export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <div className="hero">
        <img

          alt="Barbearia" 
          className="hero-image" 
        />
        <div className="hero-overlay">
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="hero-button"
          >
            Acessar site da barbearia
          </a>
        </div>
      </div>
    </div>
  );
}
