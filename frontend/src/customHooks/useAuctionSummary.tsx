import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAuctionSummaries } from "../api/fetchAuctionSummaries";
import type { Item } from "../types/item.ts";
import { useEffect, useState } from "react";
import type { AuctionSummaryNew } from "../types/auction.ts";

export const useAuctionSummaries = (items: Item[] | undefined) => {
  const queryClient = useQueryClient();
  const [nowMsSince1970, setNow] = useState(() => Date.now());

  const itemIds =
    items && items.length > 0 ? items.map((item) => item.id) : null;

  const hasLiveAuctionsChanged = (
    oldList: AuctionSummaryNew[],
    newList: AuctionSummaryNew[],
  ): boolean => {
    if (newList.length !== oldList.length) return false;
    for (let i = 0; i < oldList.length; i++) {
      if (!newList.find((a) => a.id === oldList[i].id)) return false;
    }
    return true;
  };

  const {
    data: auctionSummaries,
    isLoading: isLoadingAuctions,
    error: errorAuctions,
    isSuccess: isSuccessAuctions,
  } = useQuery({
    queryKey: ["auctionSummaries", itemIds],
    queryFn: async () => {
      const newList = await fetchAuctionSummaries(itemIds!);
      const oldList = queryClient.getQueryData<typeof newList>([
        "auctionSummaries",
        itemIds,
      ]);

      if (oldList && newList && hasLiveAuctionsChanged(oldList, newList)) {
        await queryClient.invalidateQueries({ queryKey: ["allItems"] });
        await queryClient.invalidateQueries({ queryKey: ["myItems"] });
        await queryClient.invalidateQueries({ queryKey: ["detailedItem"] });
      }

      return newList;
    },
    refetchInterval: 1000,
    enabled: itemIds !== null,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      /*    queryClient.invalidateQueries({ queryKey: ["auctionSummaries"] });
      queryClient.invalidateQueries({ queryKey: ["me"] }); */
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
