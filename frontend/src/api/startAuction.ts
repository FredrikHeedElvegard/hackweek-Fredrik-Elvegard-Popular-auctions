import type { AuctionSummaryNew } from "../types/auction";

const API_URL = import.meta.env.VITE_API_URL;

export type StartAuctionRequest = {
  startPrice: number;
  durationMinutes: number;
};

export const startAuction = async (
  itemId: number,
  request: StartAuctionRequest,
  token: string,
): Promise<AuctionSummaryNew> => {
  const res = await fetch(`${API_URL}auctions/items/${itemId}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!res.ok) throw new Error(`Failed to start auction (${res.status})`);

  const auctionSummary: AuctionSummaryNew =
    (await res.json()) as AuctionSummaryNew;
  return auctionSummary;
};
