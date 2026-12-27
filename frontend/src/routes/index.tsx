import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchAllItems } from "../api/fetchAllItems";
import { ItemCard } from "../components/items/ItemCard";
import { useAuctionSummaries } from "../customHooks/useAuctionSummary";
import { useMe } from "../customHooks/useMe";
import { useItemPopularities } from "../customHooks/useItemPopularities";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  const { data, isLoading, error, isSuccess } = useQuery({
    queryKey: ["allItems"],
    queryFn: fetchAllItems,
    staleTime: Infinity,
  });

  const { data: meData, isSuccess: meSuccess } = useMe();

  const { auctionSummaries, nowMsSince1970 } = useAuctionSummaries(data);

  const { popularities } = useItemPopularities();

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
      {data && data.length !== 0 && (
        <div className="grid grid-cols-4 gap-6">
          {data.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              belongsToUser={
                meData && meSuccess
                  ? meData.displayName === item.ownerName
                  : false
              }
              auctionSummary={
                auctionSummaries?.find(
                  (summary) => summary.itemId === item.id,
                ) ?? null
              }
              popularity={
                popularities?.find((pop) => pop.itemId === item.id) ?? null
              }
              nowMsSince1970={nowMsSince1970}
            />
          ))}
        </div>
      )}
      {data && data.length === 0 && (
        <div>There are no items yet on this website</div>
      )}
    </>
  );
}
