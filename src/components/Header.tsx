import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

// Componente de encabezado con título y subtítulo
const Header: React.FC = () => {
  return (
    <header
      className="main-header"
      style={{ position: "relative", width: "100%", padding: "20px 0" }}
    >
      <h1>Explorador de Pokémon</h1>
      <h3>React y TypeScript</h3>
      <Link to="/login" className="header-login-btn">
        👤 Ingreso Entrenador
      </Link>
      <Link
        to="/favoritos"
        className="btn-favorites"
        style={{ textDecoration: "none" }}
      >
        ⭐ Ver Favoritos
      </Link>
    </header>
  );
};

export default Header;
