import { heroApi } from "../api/hero.api";
import type { Hero } from "../types/hero.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroAction = async (name: string) => {
  const { data } = await heroApi.get<Hero>(`/${name}`);
  return { ...data, image: `${BASE_URL}/images/${data.image}` };
};
