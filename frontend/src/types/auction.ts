export type AuctionSummaryNew = {
  id: number;
  itemId: number;
  latestBid: number | null;
  latestBidder: string | null;
  endsAt: string;
};
