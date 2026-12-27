import type { Item, ItemPopularity } from "./types/item";

export const getSortedData = (
  items: Item[] | undefined,
  popularities: ItemPopularity[] | undefined,
): Item[] => {
  if (items && items.length !== 0 && popularities) {
    const sortedData: Item[] = items.map((i) => ({
      ...i,
      popularity: popularities.find((p) => p.itemId === i.id)?.popularity ?? 0,
    }));

    return sortedData.sort((a, b) => b.popularity - a.popularity);
  }
  return [];
};
