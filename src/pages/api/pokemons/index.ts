import type { NextApiRequest, NextApiResponse } from "next";
import { fetchPokemonList } from "@/lib/pokemon.api";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const limit = Number(req.query.limit ?? undefined) || undefined;
    const offset = Number(req.query.offset ?? undefined) || undefined;

    const data = await fetchPokemonList(limit, offset);
    res.status(200).json(data.results);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Ocorreu um erro no servidor";
    res.status(500).json({ error: message });
  }
}