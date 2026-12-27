const API_URL = import.meta.env.VITE_API_URL;

export const placeBid = async (
  auctionId: number,
  amount: number,
  token: string,
): Promise<void> => {
  const res = await fetch(`${API_URL}auctions/${auctionId}/bids`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount }),
  });

  if (res.status === 409) {
    throw new Error("Someone else just bid, please try again");
  }

  if (!res.ok) {
    throw new Error(`Failed to place bid (${res.status})`);
  }
};
