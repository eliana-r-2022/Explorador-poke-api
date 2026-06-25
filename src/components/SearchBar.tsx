import React, { useState } from "react";
import "../App.css";

interface SearchBarProps {
  onSearch: (searchTerm: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState<string>("");
  // Agregamos un estado para saber si el usuario aplicó una búsqueda efectiva
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formattedValue = inputValue.trim().toLowerCase().replace(/\s+/g, "-");

    onSearch(formattedValue);
    // Si mandó un texto, activamos el botón de volver. Si buscó vacío, se apaga.
    setHasSearched(formattedValue !== "");
  };

  // Nueva función para restaurar todo al inicio
  const handleClear = () => {
    setInputValue("");
    setHasSearched(false);
    onSearch("");
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        className="search-input"
        type="text"
        placeholder="Buscar Pokémon por nombre o ID..."
        value={inputValue}
        onChange={handleChange}
      />
      <button className="btn-search" type="submit">
        Buscar
      </button>

      {hasSearched && (
        <button className="btn-volver" type="button" onClick={handleClear}>
          Volver al Inicio
        </button>
      )}
    </form>
  );
};

export default SearchBar;
