import React, { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import type { Pokemon } from "../types/pokemon";
import PokemonGrid from "../components/PokemonGrid";
import SearchBar from "../components/SearchBar";
import "../App.css";

const API_URL = import.meta.env.VITE_API_URL;

export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");

  // --- NUEVOS ESTADOS PARA PAGINACIÓN LOCAL ---
  const [currentPage, setCurrentPage] = useState<number>(1);
  const POKEMONS_PER_PAGE = 20;
  // --------------------------------------------

  // 1. Le pedimos al hook los 151 Pokémon de una.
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
    setCurrentPage(1); // ¡Clave! Reiniciamos a la página 1 cuando el usuario busca algo
  };

  // 2. FILTRADO LOCAL IMPACABLE: Buscamos sobre los 151 cargados en memoria.
  const filteredPokemons: Pokemon[] =
    pokemonList && Array.isArray(pokemonList)
      ? pokemonList.filter(
          (pokemon) =>
            pokemon.name.toLowerCase().includes(searchQuery) ||
            pokemon.id.toString().includes(searchQuery),
        )
      : [];

  // --- LÓGICA DE RECORTE PARA PAGINACIÓN ---
  // Calculamos los índices del recorte
  const indexOfLastPokemon = currentPage * POKEMONS_PER_PAGE;
  const indexOfFirstPokemon = indexOfLastPokemon - POKEMONS_PER_PAGE;

  // Obtenemos solo los Pokémon de la página actual
  const currentPokemons = filteredPokemons.slice(
    indexOfFirstPokemon,
    indexOfLastPokemon,
  );

  // Calculamos el total de páginas necesarias basándonos en la lista filtrada
  const totalPages = Math.ceil(filteredPokemons.length / POKEMONS_PER_PAGE);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };
  // -----------------------------------------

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
            <>
              {/* Pasamos a la grilla únicamente los Pokémon recortados para esta página */}
              <PokemonGrid pokemonList={currentPokemons} />

              {/* MOSTRAR CONTROLES SOLO SI HAY MÁS DE UNA PÁGINA */}
              {totalPages > 1 && (
                <div className="pagination-container">
                  <button
                    type="button"
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="btn-pagination"
                  >
                    ← Anterior
                  </button>

                  <span className="page-indicator">
                    Página {currentPage} de {totalPages}
                  </span>

                  <button
                    type="button"
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="btn-pagination"
                  >
                    Siguiente →
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
};

export default Home;
