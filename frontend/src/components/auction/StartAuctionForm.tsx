import { useState } from "react";
import { useAuth } from "@clerk/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { startAuction } from "../../api/startAuction.ts";
import { toast } from "react-toastify";

export const StartAuctionForm = ({ itemId }: { itemId: number }) => {
  //const [startPrice, setStartPrice] = useState("100");
  const [durationMinutes, setDurationMinutes] = useState("1");

  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("You need to sign in first");
      return startAuction(
        itemId,
        {
          startPrice: Number(0),
          durationMinutes: Number(durationMinutes),
        },
        token,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["detailedItem", itemId] });
      queryClient.invalidateQueries({ queryKey: ["allItems"] });
      queryClient.invalidateQueries({ queryKey: ["myItems"] });
      toast.success("Auction started successfully");
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutate();
      }}
      className="flex flex-col gap-3 rounded-xl border-2 border-heat-1 p-4"
    >
      <h2>Start auction</h2>

      {/*   <label className="flex flex-col gap-1">
        Start price (kr)
        <input
          type="number"
          min={1}
          step={1}
          required
          value={startPrice}
          onChange={(e) => setStartPrice(e.target.value)}
          className="rounded-lg border border-muted bg-white p-2"
        />
      </label> */}

      <label className="flex flex-col gap-1">
        Duration
        <select
          value={durationMinutes}
          onChange={(e) => setDurationMinutes(e.target.value)}
          className="rounded-lg border border-muted bg-white p-2"
        >
          <option value="1">1 minutes</option>
          <option value="2">2 minutes</option>
        </select>
      </label>

      {error && <p className="text-red-700">{error.message}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="cursor-pointer rounded-lg bg-heat-4 px-4 py-2 font-semibold text-white hover:brightness-110 disabled:opacity-50"
      >
        {isPending ? "Starting..." : "Start auction"}
      </button>
    </form>
  );
};
