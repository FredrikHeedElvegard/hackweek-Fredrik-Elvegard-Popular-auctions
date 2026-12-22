import { Link } from "@tanstack/react-router";
import type { Item } from "../../types/item";

export const ItemCard = ({ item }: { item: Item }) => {
  return (
    <>
      <Link to="/items/$id" params={{ id: item.id }}>
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{"Owner: " + item.ownerName}</p>
          <img src={item.imageUrl} alt={item.title} width={200} />
          <p>
            Auctions: {item.auctionSummary ? "In Auction" : "Not in Auction"}
          </p>
        </div>
      </Link>
    </>
  );
};
