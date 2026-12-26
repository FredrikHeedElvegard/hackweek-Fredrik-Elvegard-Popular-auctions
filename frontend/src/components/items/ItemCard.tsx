import { Link } from "@tanstack/react-router";
import type { Item, ItemPopularity } from "../../types/item";
import { AuctionSummary } from "../auction/AuctionSummary";
import type { AuctionSummaryNew as AuctionSummaryType } from "../../types/auction";

export const ItemCard = ({
  item,
  belongsToUser,
  auctionSummary,
  popularity,
  nowMsSince1970,
}: {
  item: Item;
  belongsToUser: boolean;
  auctionSummary: AuctionSummaryType | null;
  popularity: ItemPopularity | null;
  nowMsSince1970: number;
}) => {
  const heatClasses = [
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

  let borderClass = heatClasses[0];
  if (popularity) {
    const level = Math.max(1, Math.ceil(popularity.popularity / 10));
    borderClass = heatClasses[level - 1];
  }

  return (
    <Link
      to="/items/$id"
      params={{ id: item.id.toString() }}
      className={`flex flex-col gap-2 rounded-xl ring-2 ring-inset ring-nav/80 bg-card p-3 text-ink shadow-lg transition hover:-translate-y-1 hover:shadow-xl ${borderClass}`}
    >
      <h3 className="truncate text-lg font-semibold">{item.title}</h3>
      {!belongsToUser && (
        <p className="truncate">{"Owner: " + item.ownerName}</p>
      )}
      {belongsToUser && (
        <span className="rounded-md bg-mine px-2 py-1 text-sm font-bold text-white">
          My item
        </span>
      )}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="h-48 w-full object-contain"
      />
      <AuctionSummary
        auctionSummary={auctionSummary}
        nowMsSince1970={nowMsSince1970}
        isSingleItemPage={false}
        myUserName=""
      />
      <p>{popularity?.popularity}</p>
    </Link>
  );
};
