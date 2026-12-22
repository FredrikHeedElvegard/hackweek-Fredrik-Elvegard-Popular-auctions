import { createFileRoute } from "@tanstack/react-router";
import { ItemFilters } from "../components/items/ItemFilters";
import { ItemGrid } from "../components/items/ItemGrid";
import { useMe } from "../customHooks/useMe";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { fetchMyItems } from "../api/fetchMyItems";

export const Route = createFileRoute("/collection")({
  component: CollectionPage,
});

function CollectionPage() {
  const { isSuccess: isMeSuccess } = useMe();

  const { getToken, isSignedIn } = useAuth();

  const { data, isLoading, error, isSuccess } = useQuery({
    queryKey: ["myItems"],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("No token available");
      return fetchMyItems(token);
    },
    enabled: !!isSignedIn && !!isMeSuccess,
    staleTime: Infinity,
  });

  if (!isSignedIn) return <div>Please sign in to view your collection</div>;

  if (isLoading) return <div>Loading...</div>;
  if (error)
    return (
      <div>
        Error: {error instanceof Error ? error.message : "Unknown error"}
      </div>
    );
  if (!isSuccess)
    return <div>Retrieval of collection failed for an unknown reason</div>;

  return (
    <>
      {data &&
        data.length !== 0 &&
        data.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>{"Owner: " + item.ownerName}</p>
            <img src={item.imageUrl} alt={item.title} width={200} />
            <p>
              Auctions: {item.auctionSummary ? "In Auction" : "Not in Auction"}
            </p>
          </div>
        ))}
      {data && data.length === 0 && (
        <div>You have no items in your collection</div>
      )}
      <ItemFilters />
      <ItemGrid />
    </>
  );
}
