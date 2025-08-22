"use client";

import { useEffect, useState } from "react";
import { PokemonCard } from "@/components/pokeComponents/PokemonCard";
import PokemonCardSkeleton from "@/components/pokeComponents/PokemonCardSkeleton";

interface Pokemon {
  name: string;
  image: string;
}

interface PokemonAPIResponse {
  name: string;
  url: string;
}

export default function PokemonsPage() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchPokemons() {
      const res = await fetch("/api/pokemons");
      if (!res.ok) console.error("Erro ao carregar pokémons");

      const data = await res.json();

      const formatted = data.map((p: PokemonAPIResponse) => {
        const id = p.url.split("/").filter(Boolean).pop();
        return {
          name: p.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
        };
      });

      setPokemons(formatted);
      setLoading(false);

      console.log("Lista de pokemons carregada");
    }

    fetchPokemons();
  }, []);

  const filteredPokemons = pokemons.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  if (loading) {
    return (
      <>
        <p className="text-center my-10">Carregando Pokémons...</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <PokemonCardSkeleton key={i} />
          ))}
        </div>
      </>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-10">Lista de Pokémons</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg p-2 flex-1"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {filteredPokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.name}
            name={pokemon.name}
            image={pokemon.image}
          />
        ))}
      </div>
    </main>
  );
}
