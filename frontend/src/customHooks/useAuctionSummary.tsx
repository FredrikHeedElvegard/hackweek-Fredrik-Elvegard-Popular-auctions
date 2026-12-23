import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAuctionSummaries } from "../api/fetchAuctionSummaries.ts";
import type { Item } from "../types/item.ts";
import { useEffect } from "react";

export const useAuctionSummaries = (items: Item[]) => {
  const queryClient = useQueryClient();

  const {
    data: auctionSummaries,
    isLoading,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ["auctionSummaries"],
    queryFn: async () => {
      const itemIds = items.map((item) => item.id);
      return fetchAuctionSummaries(itemIds);
    },
    staleTime: Infinity,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      queryClient.invalidateQueries({ queryKey: ["auctionSummaries"] });
      /*  for (const item of items) {
        const itemId = item.id;
        queryClient.invalidateQueries({
          queryKey: ["detailedItem", itemId],
        });
      }

      queryClient.invalidateQueries({ queryKey: ["allItems"] });
      queryClient.invalidateQueries({ queryKey: ["myItems"] }); */
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return { auctionSummaries, isLoading, error, isSuccess };
};
