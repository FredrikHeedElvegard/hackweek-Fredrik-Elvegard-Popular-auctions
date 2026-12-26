import { useState } from "react";
import { useAuth } from "@clerk/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { placeBid } from "../../api/placeBid.ts";
import type { Me } from "../../api/fetchMe.ts";

export const BidPanel = ({
  auctionId,
  latestBid,
  meData,
}: {
  auctionId: number;
  latestBid: number | null;
  meData: Me;
}) => {
  const [amount, setAmount] = useState("");
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("You need to sign in first");
      return placeBid(auctionId, Number(amount), token);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auctionSummaries"] });
      queryClient.invalidateQueries({ queryKey: ["me"] });
      setAmount("");
      toast.success("Bid placed");
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutate();
      }}
      className="flex flex-col gap-2"
    >
      <input
        type="number"
        min={(latestBid ?? 0) + 1}
        max={meData.balance}
        required
        placeholder="Your bid (kr)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="rounded-lg border border-muted bg-white p-2"
      />
      {error && <p className="text-red-700">{error.message}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="cursor-pointer rounded-lg bg-heat-4 p-2 font-semibold text-white hover:brightness-110 disabled:opacity-50"
      >
        {isPending ? "Placing bid..." : "Place bid"}
      </button>
    </form>
  );
};
