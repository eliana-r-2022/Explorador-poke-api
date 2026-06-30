import React from "react";
import { useFavorites } from "../hooks/useFavorites";
import CardItem from "../components/CardItem";
import { Link } from "react-router-dom";
import "../App.css";

const Favorites: React.FC = () => {
  // El hook useFavorites nos proporciona acceso al estado global de favoritos
  const { favorites } = useFavorites();

  return (
    <div className="home-container">
      <h2>Mis Pokémon Favoritos</h2>
      <Link
        to="/"
        className="btn-volver"
        style={{
          display: "inline-block",
          marginBottom: "20px",
          textDecoration: "none",
        }}
      >
        Volver al Explorador
      </Link>
      {favorites.length === 0 ? (
        <p style={{ textAlign: "center", color: "#64748b", marginTop: "40px" }}>
          Aún no tenés ningún Pokémon guardado como favorito.
        </p>
      ) : (
        <div className="grid">
          {favorites.map((pokemon) => (
            <CardItem key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
