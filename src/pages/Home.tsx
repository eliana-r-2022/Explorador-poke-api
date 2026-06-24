import React, { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import type { Pokemon } from "../types/pokemon";
import PokemonGrid from "../components/PokemonGrid";
import SearchBar from "../components/SearchBar";
import "../App.css";

const API_URL = import.meta.env.VITE_API_URL;

export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");

  // 1. Le pedimos al hook los 151 Pokémon de una.
  // Al no usar paginación por páginas de 20, la URL queda fija y limpia.
  const {
    data: pokemonList,
    loading,
    error,
  } = useFetch<Pokemon[]>(
    `${API_URL}pokemon?limit=151`,
    0, // Offset fijo en 0 porque cargamos toda la primera generación junta
  );

  const handleSearch = (query: string) => {
    let cleanQuery = query.trim().toLowerCase();

    // Diccionario para que encuentre a Miau y Persa con sus nombres en español
    const traducciones: Record<string, string> = {
      miau: "meowth",
      meow: "meowth",
      persa: "persian",
      mew: "mew",
    };

    if (traducciones[cleanQuery]) {
      cleanQuery = traducciones[cleanQuery];
    }

    setSearchQuery(cleanQuery);
  };

  // 2. FILTRADO LOCAL IMPACABLE: Buscamos sobre los 151 cargados en memoria.
  // Esto es instantáneo, 100% tipado estricto y no hace peticiones extras que rompan el hook.
  const filteredPokemons: Pokemon[] =
    pokemonList && Array.isArray(pokemonList)
      ? pokemonList.filter(
          (pokemon) =>
            pokemon.name.toLowerCase().includes(searchQuery) ||
            pokemon.id.toString().includes(searchQuery),
        )
      : [];

  return (
    <main>
      <SearchBar onSearch={handleSearch} />

      {loading && <p className="loading">Cargando Pokémons...</p>}
      {error && <p className="error">Error al cargar la lista de Pokémons.</p>}

      {!loading && !error && pokemonList && (
        <>
          {filteredPokemons.length === 0 && searchQuery ? (
            <p className="error">
              No se encontró ningún Pokémon con ese nombre o ID.
            </p>
          ) : (
            <PokemonGrid pokemonList={filteredPokemons} />
          )}
        </>
      )}
    </main>
  );
};

export default Home;
