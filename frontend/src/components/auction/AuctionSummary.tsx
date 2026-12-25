import type { AuctionSummaryNew as AuctionSummaryType } from "../../types/auction";

export const AuctionSummary = ({
  auctionSummary,
  nowMsSince1970,
  isSingleItemPage,
  myUserName,
}: {
  auctionSummary: AuctionSummaryType | null;
  nowMsSince1970: number;
  isSingleItemPage: boolean;
  myUserName: string;
}) => {
  let timeLeft;
  if (auctionSummary) {
    const endsAtMsSince1970 = new Date(auctionSummary.endsAt + "Z").getTime();
    timeLeft = Math.floor((endsAtMsSince1970 - nowMsSince1970) / 1000);
  }

  let textSize = "text-base";
  if (isSingleItemPage) textSize = "text-xl";

  let iAmLatestBidder = false;
  if (
    auctionSummary &&
    auctionSummary.latestBid &&
    auctionSummary.latestBidder === myUserName
  )
    iAmLatestBidder = true;

  return (
    <>
      {auctionSummary ? (
        <p
          className={`mt-auto flex flex-col items-center gap-1 rounded-lg bg-auction p-2 ${textSize} font-bold`}
        >
          <span>Auction: {timeLeft}s</span>
          <span>Latest bid: {auctionSummary.latestBid ?? "No bids"}</span>
          {isSingleItemPage && auctionSummary.latestBid && !iAmLatestBidder && (
            <span>Bidder: {auctionSummary.latestBidder}</span>
          )}
          {isSingleItemPage && auctionSummary.latestBid && iAmLatestBidder && (
            <span className="rounded-md bg-mine px-2 py-1 text-sm font-bold text-white">
              Bidder: Me
            </span>
          )}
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
