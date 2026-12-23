import type { AuctionSummary as AuctionSummaryType } from "../../types/item";

export const AuctionSummary = ({
  auctionSummary,
  nowMsSince1970,
}: {
  auctionSummary: AuctionSummaryType | null;
  nowMsSince1970: number;
}) => {
  let timeLeft;
  if (auctionSummary) {
    const endsAtMsSince1970 = new Date(auctionSummary.endsAt + "Z").getTime();
    timeLeft = Math.floor((endsAtMsSince1970 - nowMsSince1970) / 1000);
  }
  return (
    <>
      {auctionSummary ? (
        <p className="mt-auto flex flex-col items-center gap-1 rounded-lg bg-auction p-2">
          <span>Auction: {timeLeft}s</span>
          <span>Latest bid: {auctionSummary.latestBid ?? "No bids"}</span>
        </p>
      ) : (
        <p className="mt-auto rounded-lg bg-notlive p-2 text-center">
          Not in auction
        </p>
      )}
    </>
  );
};
