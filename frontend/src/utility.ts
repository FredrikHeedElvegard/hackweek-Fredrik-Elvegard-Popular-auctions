import type { ItemPopularity } from "./types/item";

export const heatClasses = [
  "border-7 border-heat-1",
  "border-7 border-heat-2",
  "border-8 border-heat-3",
  "border-8 border-heat-4",
  "border-9 border-heat-5",
  "border-10 border-heat-6",
  "border-10 border-heat-7",
  "border-12 border-heat-8",
  "border-13 border-heat-9",
  "border-15 border-heat-10",
];

export const getBorderClass = (popularity: ItemPopularity | null): string => {
  let borderClass = heatClasses[0];
  if (popularity) {
    const level = Math.max(1, Math.ceil(popularity.popularity / 10));
    borderClass = heatClasses[level - 1];
  }

  return borderClass;
};
