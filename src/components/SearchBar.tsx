import React, { useState } from "react";
import "../App.css";

// Definimos la interfaz para las Props
interface SearchBarProps {
  onSearch: (searchTerm: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState<string>("");

  // Tipado estricto para el cambio en el input [cite: 38]
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  // Tipado estricto para el envío del formulario [cite: 38]
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.toLowerCase());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        className="search-input"
        type="text"
        placeholder="Buscar Pokémon por nombre..."
        value={inputValue}
        onChange={handleChange} // Evento tipado
      />
      <button className="btn-search" type="submit">
        Buscar
      </button>
    </form>
  );
};

export default SearchBar;
