import { useQuery } from "@tanstack/react-query";
import { fetchItemPopularities } from "../api/fetchItemPopularities.ts";

export const useItemPopularities = () => {
  const { data: popularities } = useQuery({
    queryKey: ["itemPopularities"],
    queryFn: fetchItemPopularities,
    refetchInterval: 5000,
  });

  return { popularities };
};
