import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Footer from "./components/Footer";
import type { Pokemon, PokemonListItem } from "./types/pokemon";
import PokemonGrid from "./components/PokemonGrid";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Paginación
  const [offset, setOffset] = useState<number>(0);
  const limit = 12;
  const maxPokemon = 1025;
  const totalPages = Math.ceil(maxPokemon / limit); // Da 86 páginas

  // Carga los Pokémon usando el offset actual
  const fetchInitialData = async (currentOffset: number = 0) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${API_URL}pokemon?limit=${limit}&offset=${currentOffset}`,
      );
      const data = await response.json();

      const detailedPromises = data.results.map(async (p: PokemonListItem) => {
        const res = await fetch(p.url);
        return res.json();
      });

      const results = await Promise.all(detailedPromises);
      setPokemonList(results);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Se ejecuta cada vez que cambia el offset
  useEffect(() => {
    const loadPokemon = async () => {
      await fetchInitialData(offset);
    };

    loadPokemon();
  }, [offset]);

  const handleReset = () => {
    setOffset(0);
    fetchInitialData(0);
  };

  const handleSearch = async (term: string) => {
    const cleanTerm = term.toLowerCase().trim();
    if (!cleanTerm) return;

    try {
      const response = await fetch(`${API_URL}pokemon/${cleanTerm}`);
      if (response.ok) {
        const data: Pokemon = await response.json();
        setPokemonList([data]);
      } else {
        alert("Pokémon no encontrado. Intenta con otro nombre o ID.");
      }
    } catch (error) {
      console.error("Error en búsqueda:", error);
    }
  };

  // Funciones de navegación
  const handleNextPage = () => {
    setOffset((prevOffset) => {
      const nextOffset = prevOffset + limit;
      return nextOffset < maxPokemon ? nextOffset : prevOffset;
    });
  };

  const handlePrevPage = () => {
    setOffset((prevOffset) => Math.max(0, prevOffset - limit));
  };

  const handleGoToFirstPage = () => {
    setOffset(0);
  };

  const handleGoToLastPage = () => {
    setOffset((totalPages - 1) * limit);
  };

  const currentPage = Math.floor(offset / limit) + 1;

  return (
    <div className="container">
      <Header />
      <SearchBar onSearch={handleSearch} />

      {pokemonList.length === 1 && (
        <button className="btn-reset" onClick={handleReset}>
          Volver a la lista completa
        </button>
      )}

      <main>
        {loading ? (
          <p>Cargando...</p>
        ) : pokemonList.length === 1 ? (
          <div className="single-pokemon-container">
            <PokemonGrid pokemons={pokemonList} />
          </div>
        ) : (
          <PokemonGrid pokemons={pokemonList} />
        )}
      </main>

      {/* Contenedor de paginación */}
      {pokemonList.length > 1 && (
        <div className="pagination-container">
          {/* Botones de navegación directa (Primera / Última) */}
          <div className="direct-navigation">
            {/* Los botones aparecen a partir de la página 2 */}
            {currentPage > 1 && (
              <>
                <button onClick={handleGoToFirstPage} className="btn-direct">
                  ⏮️ Primera Página
                </button>

                {/* Se oculta botón de "Última Página" solo en la última página de navegación */}
                {currentPage < totalPages && (
                  <button onClick={handleGoToLastPage} className="btn-direct">
                    Última Página ⏭️
                  </button>
                )}
              </>
            )}
          </div>

          <div className="pagination">
            <button onClick={handlePrevPage} disabled={offset === 0 || loading}>
              Anterior
            </button>

            <span>
              Página {currentPage} de {totalPages}
            </span>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages || loading}
            >
              Siguiente
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;
