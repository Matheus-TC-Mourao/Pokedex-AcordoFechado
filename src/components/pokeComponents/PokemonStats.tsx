"use client"

import { Progress } from "@/components/ui/progress";

interface Stat {
  name: string;
  value: number;
}

interface PokemonStatsProps {
  stats: Stat[];
}

export function PokemonStats({ stats }: PokemonStatsProps) {
  return (
    <div className="space-y-4">
      {stats.map((stat) => (
        <div key={stat.name}>
          <div className="flex justify-between mb-1">
            <span className="capitalize">{stat.name}</span>
            <span>{stat.value}</span>
          </div>
          <Progress value={stat.value} className="h-2" />
        </div>
      ))}
    </div>
  );
}