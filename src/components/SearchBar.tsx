import React, { useState } from "react";
import "../App.css";

interface SearchBarProps {
  onSearch: (searchTerm: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 1. Limpiamos los espacios extras de las puntas y convertimos espacios internos en guiones
    const formattedValue = inputValue.trim().toLowerCase().replace(/\s+/g, "-");

    // 2. Enviamos el valor formateado (si está vacío, mandará "" y la Home restaurará la lista normal)
    onSearch(formattedValue);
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
    </form>
  );
};

export default SearchBar;
