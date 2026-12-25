import type { ItemPopularity } from "../types/item";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchItemPopularities = async (): Promise<ItemPopularity[]> => {
  const res = await fetch(`${API_URL}items/popularity`);

  if (!res.ok)
    throw new Error(`Failed to load item popularities (${res.status})`);

  const itemPopularities: ItemPopularity[] = await res.json();

  return itemPopularities;
};
