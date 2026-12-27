import { Link } from "@tanstack/react-router";
import type { Item, ItemPopularity } from "../../types/item";
import { AuctionSummary } from "../auction/AuctionSummary";
import type { AuctionSummaryNew as AuctionSummaryType } from "../../types/auction";
import { getPopulairtyClass, popularityTexts } from "../../utility";
import { useAuth } from "@clerk/react";
import { addItemView } from "../../api/addItemView";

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
  const { getToken } = useAuth();

  const handleClick = async () => {
    const token = await getToken();
    if (token && !belongsToUser) await addItemView(item.id, token);
  };

  const popularityClass = getPopulairtyClass(popularity);

  return (
    <Link
      to="/items/$id"
      params={{ id: item.id.toString() }}
      onClick={handleClick}
      className={`flex flex-col gap-2 rounded-xl ring-2 ring-inset ring-nav/80 bg-card p-3 text-ink shadow-lg transition hover:-translate-y-1 hover:shadow-xl ${popularityClass.borderClass}`}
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
      <div className="relative">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-48 w-full object-contain"
        />
        {popularityClass.heatLevel >= 2 && (
          <span
            className={`absolute bottom-2 left-2 rounded-md ${popularityClass.colorClass} px-2 py-1 text-sm font-bold text-white shadow-md`}
          >
            {popularityTexts[popularityClass.heatLevel]}
          </span>
        )}
      </div>
      <AuctionSummary
        auctionSummary={auctionSummary}
        nowMsSince1970={nowMsSince1970}
        isSingleItemPage={false}
        myUserName=""
      />
    </Link>
  );
};
