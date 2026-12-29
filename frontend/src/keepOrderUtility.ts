import type { Item } from "./types/item";

export const keepOrder = (oldItems: Item[], newItems: Item[]) => {
  const position = (item: Item) => {
    const index = oldItems.findIndex((old) => old.id === item.id);
    return index === -1 ? oldItems.length : index; // new items go last
  };

  return [...newItems].sort((a, b) => position(a) - position(b));
};
