import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAuctionSummaries } from "../api/fetchAuctionSummaries";
import type { Item } from "../types/item.ts";
import { useEffect, useState } from "react";

export const useAuctionSummaries = (items: Item[] | undefined) => {
  const queryClient = useQueryClient();
  const [nowMsSince1970, setNow] = useState(() => Date.now());

  const itemIds =
    items && items.length > 0 ? items.map((item) => item.id) : null;

  const {
    data: auctionSummaries,
    isLoading: isLoadingAuctions,
    error: errorAuctions,
    isSuccess: isSuccessAuctions,
  } = useQuery({
    queryKey: ["auctionSummaries", itemIds],
    queryFn: async () => {
      return fetchAuctionSummaries(itemIds!);
    },
    staleTime: Infinity,
    enabled: itemIds !== null,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      queryClient.invalidateQueries({ queryKey: ["auctionSummaries"] });
      queryClient.invalidateQueries({ queryKey: ["detailedItem"] });
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return {
    auctionSummaries,
    nowMsSince1970,
    isLoadingAuctions,
    errorAuctions,
    isSuccessAuctions,
  };
};
