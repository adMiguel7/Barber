import { Users } from "lucide-react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header-container">
      <h1 className="logo-text">Barbearia do Thomas</h1>

      <div className="profile-section">
        <span className="profile-name">Thomas</span>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Usuário"
          className="profile-icon"
        />
        <Users size={24} color="#ffffffff" />
      </div>
    </header>
  );
};

export default Header;
