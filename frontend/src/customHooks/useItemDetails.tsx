import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import { fetchDetailedItem } from "../api/fetchDetailedItem";

export const useItemDetails = (id: string) => {
  const { getToken } = useAuth();

  const {
    data: item,
    isLoading,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ["detailedItem", id],
    queryFn: async () => {
      let token = await getToken();
      if (!token) token = null;
      return fetchDetailedItem(id, token);
    },
    staleTime: Infinity,
  });

  return { item, isLoading, error, isSuccess };
};
