import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Footer from "./components/Footer";
import type { Pokemon, PokemonListItem } from "./types/pokemon";
import PokemonGrid from "./components/PokemonGrid";

// Obtener de .env la URL base de la API
const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Función para cargar los primeros 12 Pokémon
  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}pokemon?limit=12`);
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

  // Cargar los datos iniciales al montar el componente
  useEffect(() => {
    (async () => {
      await fetchInitialData();
    })();
  }, []);

  const handleReset = () => {
    fetchInitialData();
  };

  const handleSearch = async (term: string) => {
    // Limpiar el término de búsqueda para evitar errores por espacios o mayúsculas
    const cleanTerm = term.toLowerCase().trim();

    // Si el término está vacío después de limpiar, no hacemos nada
    if (!cleanTerm) return;

    try {
      const response = await fetch(`${API_URL}pokemon/${cleanTerm}`);

      if (response.ok) {
        const data: Pokemon = await response.json();
        // Actualizamos la lista con el Pokémon encontrado
        setPokemonList([data]);
      } else {
        alert("Pokémon no encontrado. Intenta con otro nombre o ID.");
      }
    } catch (error) {
      console.error("Error en búsqueda:", error);
    }
  };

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
        {/* Botón para volver*/}
        {loading ? <p>Cargando...</p> : <PokemonGrid pokemons={pokemonList} />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
