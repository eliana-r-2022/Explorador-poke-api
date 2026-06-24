import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        textAlign: "center",
        padding: "20px",
      }}
    >
      {/* Un emoji o podés poner una imagen de un Psyduck confundido si preferís */}
      <span style={{ fontSize: "72px", marginBottom: "20px" }}>🤷‍♂️</span>

      <h1 style={{ fontSize: "36px", color: "#ff3e3e", margin: "0 0 10px 0" }}>
        ¡Error 404!
      </h1>

      <h2
        style={{
          fontSize: "20px",
          fontWeight: "normal",
          color: "#555",
          marginBottom: "30px",
        }}
      >
        ¡Un Snorlax salvaje bloquea el camino! La página que buscas no existe.
      </h2>

      {/* Botón obligatorio usando Link para volver a la SPA sin recargar */}
      <Link
        to="/"
        style={{
          backgroundColor: "#ef5350",
          color: "white",
          padding: "12px 24px",
          borderRadius: "25px",
          textDecoration: "none",
          fontWeight: "bold",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          transition: "background-color 0.2s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#e53935")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ef5350")}
      >
        Regresar al Centro Pokémon (Inicio)
      </Link>
    </div>
  );
};

export default NotFound;
