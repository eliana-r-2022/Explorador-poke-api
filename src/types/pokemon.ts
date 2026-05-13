// Definimos la interfaz para un Pokémon, basada en la estructura de datos que devuelve la PokeAPI
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    other?: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  abilities: {
    ability: {
      name: string;
    };
  }[];
}

// Interfaz para los elementos de la lista de Pokémon que obtenemos al hacer la consulta inicial (nombre y URL)
export interface PokemonListItem {
  name: string;
  url: string;
}
