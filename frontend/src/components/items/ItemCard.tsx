import { Link } from "@tanstack/react-router";
import type {
  AuctionSummary as AuctionSummaryType,
  Item,
} from "../../types/item";
import { AuctionSummary } from "../auction/AuctionSummary";

export const ItemCard = ({
  item,
  auctionSummary,
  nowMsSince1970,
}: {
  item: Item;
  auctionSummary: AuctionSummaryType | null;
  nowMsSince1970: number;
}) => {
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
      <AuctionSummary
        auctionSummary={auctionSummary}
        nowMsSince1970={nowMsSince1970}
        isSingleItemPage={false}
      />
    </Link>
  );
};
