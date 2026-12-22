import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchMyItem as fetchDetailedItem } from "../api/fetchMyItem";

export const Route = createFileRoute("/items/$id")({
  component: () => ItemDetails(),
});

const ItemDetails = () => {
  const { id } = Route.useParams();
  const {
    data: item,
    isLoading,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ["detailedItem", id],
    queryFn: async () => fetchDetailedItem(id),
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
    return <div>Retrieval of item failed for an unknown reason</div>;

  return (
    <>
      <div key={item.id}>
        <h3>{item.title}</h3>
        <p>{"Owner: " + item.ownerName}</p>
        <img src={item.imageUrl} alt={item.title} width={500} />
        <p>Auctions: {item.auctionSummary ? "In Auction" : "Not in Auction"}</p>
      </div>
    </>
  );
};
