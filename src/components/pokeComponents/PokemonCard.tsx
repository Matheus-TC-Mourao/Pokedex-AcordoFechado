"use client"

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PokemonCardProps {
  name: string;
  image: string;
}

export function PokemonCard({ name, image }: PokemonCardProps) {
  return (
    <Link href={`/pokemons/${name}`}>
      <Card className="cursor-pointer hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="capitalize text-center">{name}</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Image
            src={image}
            alt={name}
            width={120}
            height={120}
            priority
          />
        </CardContent>
      </Card>
    </Link>
  );
}