import type { Item } from "../types/item";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchMyItem = async (id: string): Promise<Item> => {
  const res = await fetch(`${API_URL}items/${id}`);

  if (res.status === 404) throw new Error("Item not found");
  if (!res.ok) throw new Error(`Failed to load item (${res.status})`);

  return res.json();
};
