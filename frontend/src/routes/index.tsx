import { createFileRoute } from "@tanstack/react-router";
import { ItemFilters } from "../components/items/ItemFilters";
import { ItemGrid } from "../components/items/ItemGrid";
import { useQuery } from "@tanstack/react-query";
import { fetchAllItems } from "../api/fetchAllItems";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  const { data, isLoading, error, isSuccess } = useQuery({
    queryKey: ["allItems"],
    queryFn: fetchAllItems,
    staleTime: Infinity,
  });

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
