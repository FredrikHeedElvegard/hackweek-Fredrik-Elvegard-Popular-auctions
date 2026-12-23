import type { ItemDetails } from "../types/item";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchDetailedItem = async (
  id: number,
  token: string | null,
): Promise<ItemDetails> => {
  const res = await fetch(`${API_URL}items/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 404) throw new Error("Item not found");
  if (!res.ok) throw new Error(`Failed to load item (${res.status})`);

  const items: ItemDetails = await res.json();

  return items;
};
