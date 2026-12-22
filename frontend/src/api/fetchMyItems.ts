import type { Item } from "../types/item.ts";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchMyItems = async (token: string): Promise<Item[]> => {
  const res = await fetch(`${API_URL}items/mine`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error(`Failed to load your items (${res.status})`);

  const items: Item[] = await res.json();

  return items;
};
