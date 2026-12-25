import type { AuctionSummaryNew as AuctionSummaryType } from "../../types/auction";

export const AuctionSummary = ({
  auctionSummary,
  nowMsSince1970,
  isSingleItemPage,
}: {
  auctionSummary: AuctionSummaryType | null;
  nowMsSince1970: number;
  isSingleItemPage: boolean;
}) => {
  let timeLeft;
  if (auctionSummary) {
    const endsAtMsSince1970 = new Date(auctionSummary.endsAt + "Z").getTime();
    timeLeft = Math.floor((endsAtMsSince1970 - nowMsSince1970) / 1000);
  }

  let textSize = "text-base";
  if (isSingleItemPage) textSize = "text-xl";
  return (
    <>
      {auctionSummary ? (
        <p
          className={`mt-auto flex flex-col items-center gap-1 rounded-lg bg-auction p-2 ${textSize} font-bold`}
        >
          <span>Auction: {timeLeft}s</span>
          <span>Latest bid: {auctionSummary.latestBid ?? "No bids"}</span>
        </p>
      ) : (
        <p
          className={`mt-auto flex flex-col items-center gap-1 rounded-lg bg-notlive p-2 ${textSize} font-bold`}
        >
          Not in auction
        </p>
      )}
    </>
  );
};
