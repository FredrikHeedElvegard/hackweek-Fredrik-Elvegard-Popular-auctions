export type AuctionSummary = {
  id: number;
  latestBid: number | null;
  endsAt: string;
};

export type Item = {
  id: number;
  title: string;
  imageUrl: string;
  ownerName: string;
  popularity: number;
  likeCount: number;
  auctionSummary: AuctionSummary | null; // null = not on auction
};

export type ItemDetails = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  ownerName: string;
  popularity: number;
  likeCount: number;
  auctionSummary: AuctionSummary | null;
  isMine: boolean;
  likedByMe: boolean;
};

export type ItemPopularity = {
  itemId: number;
  popularity: number;
};

export type PopularityClass = {
  borderClass: string;
  colorClass: string;
  heatLevel: number;
};
