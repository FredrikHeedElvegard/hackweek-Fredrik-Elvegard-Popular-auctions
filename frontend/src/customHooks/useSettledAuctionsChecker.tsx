/* import { useAuth } from "@clerk/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export const useSettledAuctionsChecker = (enabled: boolean) => {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  const [mySettledAuctionsState, setMySettledAuctionsState] = useState([]);

  const { data: mySettledAuctions } = useQuery({
    queryKey: ["settledAuctions"],
    queryFn: async () => {
      const token = await getToken();
      return fetchMySettledAuctions(token);
    },
    staleTime: Infinity,
    enabled: enabled,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      queryClient.invalidateQueries({ queryKey: ["settledAuctions"] });
      if (mySettledAuctions) {
        if (mySettledAuctions != mySettledAuctionsState) {
          setMySettledAuctionsState(mySettledAuctions);
          queryClient.invalidateQueries({ queryKey: ["allItems"] });
          queryClient.invalidateQueries({ queryKey: ["myItems"] });
          queryClient.invalidateQueries({ queryKey: ["detailedItem"] });
          toast.success("Congratz on winning an auction");
        }
      }
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return {
    mySettledAuctions,
  };
};
 */
