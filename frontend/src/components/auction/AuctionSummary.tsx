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

  let iAmLatestBidder = false;
  if (
    auctionSummary &&
    auctionSummary.latestBid &&
    auctionSummary.latestBidder === myUserName
  )
    iAmLatestBidder = true;

  const valueSize = isSingleItemPage ? "text-3xl" : "text-xl";
  const layout = isSingleItemPage ? "flex flex-col" : "grid grid-cols-2";
  const hasBids = !!auctionSummary?.latestBid;

  return (
    <>
      {auctionSummary ? (
        <div className={`mt-auto ${layout} gap-2`}>
          <div className="flex flex-col items-center rounded-lg bg-auction p-2 text-ink">
            <span className="text-xs font-semibold uppercase tracking-wide">
              In Auction:
            </span>
            <span className={`${valueSize} font-bold`}> {timeLeft}s</span>
          </div>

          {hasBids ? (
            <div className="flex flex-col items-center rounded-lg bg-nav p-2 text-cream">
              <span className="text-xs font-semibold uppercase tracking-wide">
                Latest bid:
              </span>
              <span className={`${valueSize} font-bold`}>
                {auctionSummary.latestBid} kr
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-lg bg-idle p-2 text-ink">
              <span className={`${valueSize} font-bold`}>No bids yet</span>
            </div>
          )}

          {isSingleItemPage && hasBids && (
            <div
              className={`flex flex-col items-center rounded-lg p-2 ${
                iAmLatestBidder ? "bg-mine text-white" : "bg-idle text-ink"
              }`}
            >
              <span className="text-xs font-semibold uppercase tracking-wide">
                Highest bidder
              </span>
              <span className="text-xl font-bold">
                {iAmLatestBidder ? "Me!" : auctionSummary.latestBidder}
              </span>
            </div>
          )}
        </div>
      ) : (
        <p className="mt-auto rounded-lg bg-idle p-2 text-center text-lg font-bold">
          Not in auction
        </p>
      )}
    </>
  );
};
