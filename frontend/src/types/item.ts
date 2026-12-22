export type AuctionSummary = {
  id: string;
  latestBid: number | null;
  endsAt: string;
};

export type Item = {
  id: string;
  title: string;
  imageUrl: string;
  ownerName: string;
  popularity: number;
  likeCount: number;
  auctionSummary: AuctionSummary | null; // null = not on auction
};
