import type { NextApiRequest, NextApiResponse } from "next";
import { fetchPokemonDetails } from "@/lib/pokemon.api";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { name } = req.query;
    const data = await fetchPokemonDetails(name as string);
    res.status(200).json(data);
  } catch (error) {
     const message =
      error instanceof Error ? error.message : "Ocorreu um erro no servidor.";
    res.status(500).json({ error: message });
  }
}