import { createFileRoute } from "@tanstack/react-router";
import { useMe } from "../customHooks/useMe";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { fetchMyItems } from "../api/fetchMyItems";
import { ItemCard } from "../components/items/ItemCard";
import { useAuctionSummaries } from "../customHooks/useAuctionSummary";
import { useItemPopularities } from "../customHooks/useItemPopularities";
import WelcomeNewUser from "../components/WelcomeNewUser";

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

  const { data: meData, isSuccess: meSuccess } = useMe();

  const { auctionSummaries, nowMsSince1970 } = useAuctionSummaries(data);

  const { popularities } = useItemPopularities();

  if (!isSignedIn)
    return <h2 className="text-ink">Sign in to view your collection</h2>;

  if (isLoading) return <h2 className="text-ink">Loading...</h2>;
  if (error)
    return (
      <h2 className="text-ink">
        Error: {error instanceof Error ? error.message : "Unknown error"}
      </h2>
    );
  if (!isSuccess)
    return (
      <h2 className="text-ink">
        Retrieval of collection failed for an unknown reason
      </h2>
    );

  if (meData && meData.isNewUser)
    return <WelcomeNewUser username={meData.displayName} />;

  return (
    <>
      {data && data.length !== 0 && meData && meSuccess && (
        <div className="grid grid-cols-4 gap-6">
          {data.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              belongsToUser={meData.displayName === item.ownerName}
              auctionSummary={
                auctionSummaries?.find(
                  (summary) => summary.itemId === item.id,
                ) ?? null
              }
              popularity={
                popularities?.find((pop) => pop.itemId === item.id)
                  ?.popularity ?? 0
              }
              nowMsSince1970={nowMsSince1970}
            />
          ))}
        </div>
      )}
      {data && data.length === 0 && (
        <div>You have no items in your collection</div>
      )}
    </>
  );
}
