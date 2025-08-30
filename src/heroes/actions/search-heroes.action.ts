import { heroApi } from "../api/hero.api";
import type { Hero } from "../types/hero.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

interface Options {
  name?: string;
  team?: string;
  category?: string;
  universe?: string;
  status?: string;
  strength?: string;
}

export const searchHeroesAction = async (options: Options): Promise<Hero[]> => {
  const { name, team, category, universe, status, strength } = options;
  if (!name && !team && !category && !universe && !status && !strength)
    return [];
  const { data } = await heroApi.get("/search", {
    params: {
      name,
      team,
      category,
      universe,
      status,
      strength,
    },
  });
  const heroes = data.map((hero: Hero) => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }));
  return heroes;
};
