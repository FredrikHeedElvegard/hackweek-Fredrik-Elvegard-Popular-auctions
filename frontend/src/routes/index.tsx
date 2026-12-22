import { createFileRoute } from "@tanstack/react-router";
import { ItemFilters } from "../components/items/ItemFilters";
import { ItemGrid } from "../components/items/ItemGrid";
import { useQuery } from "@tanstack/react-query";
import { fetchAllItems } from "../api/fetchAllItems";
import { ItemCard } from "../components/items/ItemCard";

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
        data.map((item) => <ItemCard item={item} />)}
      {data && data.length === 0 && (
        <div>There are no items yet on this website</div>
      )}
      <ItemFilters />
      <ItemGrid />
    </>
  );
}
