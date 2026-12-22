import type { Item } from "../types/item";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchAllItems = async (): Promise<Item[]> => {
  const res = await fetch(`${API_URL}items`);

  if (!res.ok) throw new Error(`Failed to load items (${res.status})`);

  const items: Item[] = await res.json();

  return items;
};
