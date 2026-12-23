import type { AuctionSummaryNew } from "../types/auction";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchAuctionSummaries = async (
  itemIds: number[],
): Promise<AuctionSummaryNew[]> => {
  let params = "";
  itemIds.forEach((id) => (params += `itemIds=${id}&`));

  const res = await fetch(`${API_URL}auctions?${params}`);

  if (!res.ok)
    throw new Error(`Failed to load auction summaries (${res.status})`);

  const summaries: AuctionSummaryNew[] = await res.json();
  return summaries;
};
