import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchItemPopularities } from "../api/fetchItemPopularities.ts";

export const useItemPopularities = () => {
  const queryClient = useQueryClient();

  const { data: popularities } = useQuery({
    queryKey: ["itemPopularities"],
    queryFn: async () => {
      const newList = await fetchItemPopularities();
      const oldList = queryClient.getQueryData<typeof newList>([
        "itemPopularities",
      ]);

      //comparing the populairty lists will calso compare the number of items in the database since last fetch
      //so we invalidate allItem queries if new items have been added
      if (oldList && newList.length > oldList.length) {
        queryClient.invalidateQueries({ queryKey: ["allItems"] });
      }

      return newList;
    },
    refetchInterval: 5000,
  });

  return { popularities };
};
