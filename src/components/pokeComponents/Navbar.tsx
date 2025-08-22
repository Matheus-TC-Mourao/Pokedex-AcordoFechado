"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <header className="w-full bg-red-500 text-white py-5 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/pokemons" className="font-bold text-xl">
          Pokédex
        </Link>
      </div>
    </header>
  );
}