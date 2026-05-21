import type { Pokemon } from "../types/pokemon";
import CardItem from "./CardItem";
import "../App.css";

// Interfaz de Props para el componente PokemonGrid
interface PokemonGridProps {
  pokemons: Pokemon[];
}
// Muestra una cuadrícula de Pokémon usando el componente CardItem para cada uno
const PokemonGrid: React.FC<PokemonGridProps> = ({ pokemons }) => {
  return (
    <div className="grid">
      {pokemons.map((pokemon) => (
        <CardItem key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  );
};

export default PokemonGrid;
