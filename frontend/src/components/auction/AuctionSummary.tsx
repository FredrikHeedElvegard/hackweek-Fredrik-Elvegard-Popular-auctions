import type { AuctionSummary as AuctionSummaryType } from "../../types/item";

export const AuctionSummary = ({
  auctionSummary,
}: {
  auctionSummary: AuctionSummaryType | null;
}) => {
  return (
    <p className="mt-auto rounded-lg bg-auction p-2 text-center">
      {auctionSummary ? "In Auction" : "Not in Auction"}
    </p>
  );
};
