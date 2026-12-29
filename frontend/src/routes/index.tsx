import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAllItems } from "../api/fetchAllItems";
import { ItemCard } from "../components/items/ItemCard";
import { useAuctionSummaries } from "../customHooks/useAuctionSummary";
import { useMe } from "../customHooks/useMe";
import { useItemPopularities } from "../customHooks/useItemPopularities";
import WelcomeNewUser from "../components/WelcomeNewUser";
import { keepOrder } from "../keepOrderUtility";
import type { Item } from "../types/item";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, error, isSuccess } = useQuery({
    queryKey: ["allItems"],
    queryFn: async () => {
      const newItems = await fetchAllItems();
      const oldItems = queryClient.getQueryData<Item[]>(["allItems"]);
      return oldItems ? keepOrder(oldItems, newItems) : newItems;
    },
    staleTime: Infinity,
    gcTime: 20000,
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
    queryClient.resetQueries({ queryKey: ["allItems"] });

  if (meData && meData.isNewUser)
    return <WelcomeNewUser username={meData.displayName} />;

  return (
    <>
      <div className="mb-3 flex justify-center">
        <button
          onClick={clickSortByPopularity}
          type="button"
          className="cursor-pointer rounded-lg bg-nav px-3 py-1.5 text-sm font-semibold text-cream shadow-md transition hover:bg-nav/85 active:scale-95"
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
