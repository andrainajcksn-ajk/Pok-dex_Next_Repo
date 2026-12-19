import ListePokemon from "@/components/ListePokemon";
import type { Pokemon, PokeApiResponse } from "@/types/pokemon";

async function getPokemons(): Promise<Pokemon[]> {
  const requetes: Promise<PokeApiResponse>[] = [];
  for (let i = 1; i <= 100; i++) {
    const apiPokemon = `https://pokeapi.co/api/v2/pokemon/${i}`;
    requetes.push(
      fetch(apiPokemon).then(
        (r) => r.json() as Promise<PokeApiResponse>
      )
    );
  }
  const resultat = await Promise.all(requetes);
  return resultat.map((p) => ({
    id: p.id,
    name: p.name,
    image: p.sprites.front_default,
    types: p.types.map((t) => t.type.name),
  }));
}

export default async function Page() {
  const pokemons = await getPokemons();
  return <ListePokemon pokemons={pokemons} />;
}