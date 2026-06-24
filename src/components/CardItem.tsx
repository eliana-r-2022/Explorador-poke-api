import React from "react";
import type { Pokemon } from "../types/pokemon";
import "../App.css";
import { Link } from "react-router-dom";

// Interfaz de Props
interface CardItemProps {
  pokemon: Pokemon;
}
// Componente que muestra información de un Pokémon
const CardItem: React.FC<CardItemProps> = ({ pokemon }) => {
  return (
    <div className="pokemon-card">
      <img
        src={
          pokemon.sprites.other?.["official-artwork"].front_default ||
          pokemon.sprites.front_default
        }
        alt={pokemon.name}
      />
      <h3>{pokemon.name.toUpperCase()}</h3>
      <div className="pokemon-info">
        <span>ID: #{pokemon.id}</span>
        <div className="types">
          {pokemon.types.map((t) => (
            <span key={t.type.name} className={`type-badge ${t.type.name}`}>
              {t.type.name}
            </span>
          ))}
        </div>
      </div>
      {/* --- AQUÍ AGREGAMOS LA REDIRECCIÓN --- */}
      <Link
        to={`/item/${pokemon.id}`}
        className="btn-detail"
        style={{
          display: "block",
          textAlign: "center",
          marginTop: "10px",
          textDecoration: "none",
        }}
      >
        Ver Detalle
      </Link>
      {/* ------------------------------------- */}
    </div>
  );
};

export default CardItem;
