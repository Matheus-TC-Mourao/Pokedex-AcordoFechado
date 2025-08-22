export interface PokemonDTO {
  id: number;
  name: string;
  image: string;
  types: string[];
  abilities: string[];
  stats: {
    hp: number;
    attack: number;
    defense: number;
    speed: number;
  };
}
