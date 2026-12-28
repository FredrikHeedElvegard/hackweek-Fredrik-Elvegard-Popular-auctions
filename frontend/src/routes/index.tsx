import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAllItems } from "../api/fetchAllItems";
import { ItemCard } from "../components/items/ItemCard";
import { useAuctionSummaries } from "../customHooks/useAuctionSummary";
import { useMe } from "../customHooks/useMe";
import { useItemPopularities } from "../customHooks/useItemPopularities";
import WelcomeNewUser from "../components/WelcomeNewUser";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, error, isSuccess } = useQuery({
    queryKey: ["allItems"],
    queryFn: fetchAllItems,
    staleTime: Infinity,
  });

  const { data: meData, isSuccess: meSuccess } = useMe();

  const { auctionSummaries, nowMsSince1970 } = useAuctionSummaries(data);

  const { popularities } = useItemPopularities();

  if (isLoading) return <h2 className="text-ink">Loading...</h2>;
  if (error)
    return (
      <div>
        Error: {error instanceof Error ? error.message : "Unknown error"}
      </div>
    );
  if (!popularities)
    return <h2 className="text-ink">Still waiting for items to load...</h2>;
  if (!isSuccess || !data)
    return (
      <h2 className="text-ink">
        Retrieval of collection failed for an unknown reason
      </h2>
    );

  const clickSortByPopularity = () =>
    queryClient.invalidateQueries({ queryKey: ["allItems"] });

  if (meData && meData.isNewUser)
    return <WelcomeNewUser username={meData.displayName} />;

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={clickSortByPopularity}
          type="button"
          className="cursor-pointer rounded-lg bg-nav px-4 py-2 text-sm font-semibold text-cream shadow-md transition hover:bg-nav/85 active:scale-95"
        >
          Sort by popularity
        </button>
      </div>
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
              auctionSummaries?.find((summary) => summary.itemId === item.id) ??
              null
            }
            popularity={
              popularities?.find((pop) => pop.itemId === item.id)?.popularity ??
              0
            }
            nowMsSince1970={nowMsSince1970}
          />
        ))}
      </div>
      {data.length === 0 && <div>There are no items yet on this website</div>}
    </>
  );
}
