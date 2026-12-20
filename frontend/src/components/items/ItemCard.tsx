import { Link } from "@tanstack/react-router";
import { MockBox } from "../MockBox";
import { AuctionSummary } from "../auction/AuctionSummary";
import { PopularityInfo } from "./PopularityInfo";

export const ItemCard = () => (
  <Link to="/items/$id" params={{ id: "1" }}>
    <MockBox name="PopularityFrame">
      <MockBox name="ItemCard">
        <h3>Title of the item</h3>
        <div className="aspect-square bg-gray-200 mb-2" />
        <AuctionSummary />
        <PopularityInfo />
      </MockBox>
    </MockBox>
  </Link>
);
