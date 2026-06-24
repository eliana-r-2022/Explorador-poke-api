import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useFavorites } from "../hooks/useFavorites";
import type { Pokemon } from "../types/pokemon";
import "./Details.css"; // Creamos un archivo de estilos exclusivo

const API_URL = import.meta.env.VITE_API_URL;

const Details = () => {
  const { id } = useParams<{ id: string }>();
  const {
    data: pokemon,
    loading,
    error,
  } = useFetch<Pokemon>(`${API_URL}pokemon/${id}?`, 0);

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading)
    return (
      <div className="detail-status">
        <p className="loading">Cargando detalles...</p>
      </div>
    );
  if (error || !pokemon)
    return (
      <div className="detail-status">
        <p className="error">No se pudo cargar el Pokémon.</p>
      </div>
    );

  const favoriteExist = isFavorite(pokemon.id);

  const handleFavoriteToggle = () => {
    if (favoriteExist) {
      removeFavorite(pokemon.id);
    } else {
      addFavorite(pokemon);
    }
  };

  return (
    <div className="detail-page-container">
      <Link to="/" className="back-link">
        ← Volver al Inicio
      </Link>

      <div className="detail-card">
        <span className="pokemon-id-badge">
          #{pokemon.id.toString().padStart(3, "0")}
        </span>

        <div className="image-container">
          {pokemon.sprites?.other?.["official-artwork"]?.front_default && (
            <img
              src={pokemon.sprites.other["official-artwork"].front_default}
              alt={pokemon.name}
              className="pokemon-detail-image"
            />
          )}
        </div>

        <h2 className="pokemon-detail-name">{pokemon.name.toUpperCase()}</h2>

        <div className="types-container">
          {pokemon.types?.map((t, index: number) => (
            <span
              key={index}
              className={`type-tag type-${t.type.name.toLowerCase()}`}
            >
              {t.type.name}
            </span>
          ))}
        </div>

        <button
          onClick={handleFavoriteToggle}
          className={`fav-button ${favoriteExist ? "is-fav" : ""}`}
        >
          {favoriteExist ? "⭐ Quitar de Favoritos" : "☆ Agregar a Favoritos"}
        </button>
      </div>
    </div>
  );
};

export default Details;
