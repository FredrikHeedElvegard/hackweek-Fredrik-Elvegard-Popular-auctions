import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import { fetchAuctionSummaries } from "../api/fetchAuctionSummaries.ts";
import type { Item } from "../types/item.ts";

export const useAuctionSummaries = (items: Item[]) => {
  const { getToken } = useAuth();

  const {
    data: item,
    isLoading,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ["detailedItem", id],
    queryFn: fetchAuctionSummaries,
    staleTime: Infinity,
  });

  return { item, isLoading, error, isSuccess };
};
