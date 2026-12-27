import type { PopularityClass } from "./types/item";

export const popularityTexts = [
  "undefined",
  "undefined",
  "Has interest",
  "Has interest",
  "Popular",
  "Popular",
  "Very popular",
  "Very popular",
  "Extremly popular",
  "Extremly popular",
  "Extremly popular",
];

export const borderClasses = [
  "border-7 border-heat-1",
  "border-7 border-heat-2",
  "border-8 border-heat-3",
  "border-8 border-heat-4",
  "border-9 border-heat-5",
  "border-10 border-heat-6",
  "border-10 border-heat-7",
  "border-11 border-heat-8",
  "border-12 border-heat-9",
  "border-13 border-heat-10",
];

export const colorClasses = [
  "bg-heat-1",
  "bg-heat-2",
  "bg-heat-3",
  "bg-heat-4",
  "bg-heat-5",
  "bg-heat-6",
  "bg-heat-7",
  "bg-heat-8",
  "bg-heat-9",
  "bg-heat-10",
];

export const getPopulairtyClass = (popularity: number): PopularityClass => {
  const level = Math.max(1, Math.ceil(popularity / 10));
  const popularityClass = {
    borderClass: borderClasses[level - 1],
    colorClass: colorClasses[level - 1],
    heatLevel: level,
  };

  return popularityClass;
};
