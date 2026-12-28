import { createFileRoute } from "@tanstack/react-router";
import { BidPanel } from "../components/auction/BidPanel";
import { StartAuctionForm } from "../components/auction/StartAuctionForm";
import { useItemDetails } from "../customHooks/useItemDetails";
import { AuctionSummary } from "../components/auction/AuctionSummary";
import { useAuctionSummaries } from "../customHooks/useAuctionSummary";
import type { ItemDetails } from "../types/item";
import { useMe } from "../customHooks/useMe";
import { useItemPopularities } from "../customHooks/useItemPopularities";
import { getPopulairtyClass, popularityTexts } from "../utility";
import WelcomeNewUser from "../components/WelcomeNewUser";

export const Route = createFileRoute("/items/$id")({
  component: () => ItemDetails(),
});

const ItemDetails = () => {
  const { id: idParam } = Route.useParams();
  const id = Number(idParam);

  const { data: meData, isSuccess: isMeInfoSuccess } = useMe();

  const { item, isLoading, error, isSuccess } = useItemDetails(id);

  const { auctionSummaries, nowMsSince1970 } = useAuctionSummaries(
    item ? [item] : undefined,
  );

  const { popularities } = useItemPopularities();

  if (isLoading) return <h2 className="text-ink">Loading...</h2>;
  if (error)
    return (
      <h2 className="text-ink">
        Error: {error instanceof Error ? error.message : "Unknown error"}
      </h2>
    );
  if (!isSuccess || !item)
    return (
      <h2 className="text-ink">
        Retrieval of item failed for an unknown reason
      </h2>
    );

  const popularity =
    popularities?.find((p) => p.itemId === item.id)?.popularity ?? 0;

  const popularityClass = getPopulairtyClass(popularity);

  if (meData && meData.isNewUser)
    return <WelcomeNewUser username={meData.displayName} />;

  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="flex flex-col gap-3">
        <div
          className={`flex flex-col gap-2 rounded-xl ring-2 ring-inset ring-nav/80 bg-card p-3 text-ink shadow-lg transition hover:-translate-y-1 hover:shadow-xl ${popularityClass.borderClass}`}
        >
          <img
            src={item.imageUrl}
            alt={item.title}
            className="aspect-square w-full object-contain"
          />
        </div>

        {popularityClass.heatLevel >= 2 && (
          <span
            className={`rounded-md ${popularityClass.colorClass} px-2 py-1 text-sm font-bold text-white`}
          >
            {popularityTexts[popularityClass.heatLevel]}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3 rounded-xl bg-card p-6 text-ink shadow-lg">
        <div>
          <h1>{item.title}</h1>
          {!item.isMine && <p>Owner: {item.ownerName}</p>}
          {item.isMine && (
            <span className="rounded-md bg-mine px-3 py-1 text-sm font-bold text-white">
              My item
            </span>
          )}
        </div>
        <div>
          <AuctionSummary
            auctionSummary={
              auctionSummaries
                ? auctionSummaries.length > 0
                  ? auctionSummaries[0].itemId == id
                    ? auctionSummaries[0]
                    : null
                  : null
                : null
            }
            nowMsSince1970={nowMsSince1970}
            isSingleItemPage={true}
            myUserName={meData && isMeInfoSuccess ? meData.displayName : ""}
          />
        </div>
        {!item.isMine &&
          auctionSummaries &&
          auctionSummaries[0] &&
          isMeInfoSuccess && (
            <BidPanel
              auctionId={auctionSummaries[0].id}
              latestBid={auctionSummaries[0].latestBid}
              meData={meData!}
            />
          )}
        {/* <BidHistory /> */}
        {item.isMine && !item.auctionSummary && (
          <StartAuctionForm itemId={item.id} />
        )}
        {item.description && (
          <div>
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
              Description
            </h2>
            <p className="leading-relaxed">{item.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};
