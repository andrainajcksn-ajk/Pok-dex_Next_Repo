export interface PokeApiResponse {
  id: number;
  name: string;
  sprites: { front_default: string | null };
  types: { type: { name: string } }[];
}

export interface Pokemon {
  id: number;
  name: string;
  image: string | null;
  types: string[];
}