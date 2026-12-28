import { useQuery } from "@tanstack/react-query";
import { fetchMe } from "../api/fetchMe";
import { useAuth } from "@clerk/react";

export const useMe = () => {
  const { getToken, isSignedIn } = useAuth();

  const { data, isLoading, error, isSuccess } = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("No token available");
      const data = await fetchMe(token);
      return data;
    },
    enabled: !!isSignedIn,
    refetchInterval: (query) => (query.state.data?.isNewUser ? false : 1000),
  });

  return { data, isLoading, error, isSuccess, isSignedIn };
};
