"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { PokemonStats } from "@/components/pokeComponents/PokemonStats";
import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { typeColors } from "@/utils/pokemonColors";
import PokemonDetailSkeleton from "@/components/pokeComponents/PokemonDetailsSkeleton";

interface PokemonDetail {
  name: string;
  image: string;
  abilities: string[];
  types: string[];
  stats: { [key: string]: number };
  weight: number;
  height: number;
}

export default function PokemonDetailPage() {
  const router = useRouter();
  const {name} = useParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    async function fetchPokemon() {
      try {
        const res = await fetch(`/api/pokemons/${name}`);
        const data = await res.json();
        setPokemon(data);
      } catch (err) {
        console.error("Erro ao buscar detalhes do pokémon", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [name]);

  if (loading) {
    return (
      <>
    <p className="text-center mt-6">Carregando {name}...</p>
    <PokemonDetailSkeleton/>
      </>
  )
  }

  if (!pokemon) {
    return <p className="text-center mt-10">Pokémon não encontrado.</p>;
  }

  return (
    <main className="container mx-auto px-4 py-8">

      <div className="flex justify-center items-center min-h-screen p-6">
        <Card className="w-full max-w-4xl shadow-lg rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-2xl capitalize">
              {pokemon.name}
            </CardTitle>
            <Button variant="outline" onClick={() => router.back()}>
              ← Voltar
            </Button>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Imagem */}
              <div className="flex justify-center">
                <Image
                  src={pokemon.image}
                  alt={pokemon.name}
                  width={250}
                  height={250}
                  className="object-contain"
                />
              </div>

              {/* Características */}
              <div className="space-y-4">
                {/* Tipos */}
                <div>
                  <h3 className="font-semibold">Tipo:</h3>
                  <div className="flex gap-2 mt-1">
                    {pokemon.types.map((t) => (
                      <span
                        key={t}
                        className={`px-3 py-1 rounded-full text-white text-sm ${typeColors[t] || "bg-gray-500"}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Habilidades */}
                <div>
                  <h3 className="font-semibold">Habilidades:</h3>
                  <ul className="list-disc list-inside">
                    {pokemon.abilities.map((a) => (
                      <li key={a} className="capitalize">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stats */}
                <div>
                  <h3 className="font-semibold mb-2">Stats:</h3>
                  <PokemonStats
                    stats={Object.entries(pokemon.stats).map(
                      ([name, value]) => ({
                        name,
                        value: value as number,
                      })
                    )}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
