import type { AuctionSummary } from "../types/item";

const API_URL = import.meta.env.VITE_API_URL;

export type StartAuctionRequest = {
  startPrice: number;
  durationMinutes: number;
};

export const startAuction = async (
  itemId: number,
  request: StartAuctionRequest,
  token: string,
): Promise<AuctionSummary> => {
  const res = await fetch(`${API_URL}auctions/items/${itemId}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!res.ok) throw new Error(`Failed to start auction (${res.status})`);

  const auctionSummary: AuctionSummary = (await res.json()) as AuctionSummary;
  return auctionSummary;
};
