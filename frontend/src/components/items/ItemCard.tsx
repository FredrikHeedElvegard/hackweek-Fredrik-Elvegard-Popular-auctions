import { Link } from "@tanstack/react-router";
import type { Item } from "../../types/item";
import { AuctionSummary } from "../auction/AuctionSummary";

export const ItemCard = ({ item }: { item: Item }) => {
  const borderColor = "border-frame"; // Default border color

  return (
    <Link
      to="/items/$id"
      params={{ id: item.id.toString() }}
      className={`flex flex-col gap-2 rounded-xl border-10 p-3 ${borderColor}`}
    >
      <h3 className="truncate text-lg font-semibold">{item.title}</h3>
      <p className="truncate">{"Owner: " + item.ownerName}</p>
      <img
        src={item.imageUrl}
        alt={item.title}
        className="h-48 w-full object-contain"
      />
      <AuctionSummary auctionSummary={item.auctionSummary} />
    </Link>
  );
};
