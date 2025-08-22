import { PokemonDTO } from "@/types/pokemon.dto";

const API_BASE = "https://pokeapi.co/api/v2";

interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
}

interface PokeApiStat {
  base_stat: number;
  stat: {
    name: string;
  };
}

interface PokeApiType {
  type: {
    name: string;
  };
}

interface PokeApiAbility {
  ability: {
    name: string;
  };
}

interface PokeApiPokemonResponse {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  types: PokeApiType[];
  abilities: PokeApiAbility[];
  stats: PokeApiStat[];
  height: number;
  weight: number;
}

export async function fetchPokemonList(
  limit = 100,
  offset = 0
): Promise<PokemonListResponse> {
  const res = await fetch(
    `${API_BASE}/pokemon?limit=${limit}&offset=${offset}`
  );
  if (!res.ok) throw new Error("Erro ao buscar lista de pokemons");

  return await res.json();
}

export async function fetchPokemonDetails(nameOrId: string): Promise<PokemonDTO> {
  const res = await fetch(`${API_BASE}/pokemon/${nameOrId}`);
  if (!res.ok) throw new Error("Pokemon não encontrado");

  const data: PokeApiPokemonResponse = await res.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name),
    abilities: data.abilities.map((a) => a.ability.name),
    stats: {
     hp: data.stats.find((s) => s.stat.name === "hp")?.base_stat || 0,
      attack:
        data.stats.find((s) => s.stat.name === "attack")?.base_stat || 0,
      defense:
        data.stats.find((s) => s.stat.name === "defense")?.base_stat || 0,
      speed:
        data.stats.find((s) => s.stat.name === "speed")?.base_stat || 0,
    },
  };
}
