import { createFileRoute } from "@tanstack/react-router";
import { PopularityInfo } from "../components/items/PopularityInfo";
import { BidHistory } from "../components/auction/BidHistory";
import { BidPanel } from "../components/auction/BidPanel";
import { StartAuctionForm } from "../components/auction/StartAuctionForm";
import { useItemDetails } from "../customHooks/useItemDetails";

export const Route = createFileRoute("/items/$id")({
  component: () => ItemDetails(),
});

const ItemDetails = () => {
  const { id: idParam } = Route.useParams();
  const id = Number(idParam);

  const { item, isLoading, error, isSuccess } = useItemDetails(id);

  if (isLoading) return <div>Loading...</div>;
  if (error)
    return (
      <div>
        Error: {error instanceof Error ? error.message : "Unknown error"}
      </div>
    );
  if (!isSuccess || !item)
    return <div>Retrieval of item failed for an unknown reason</div>;

  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="rounded-xl border-10 border-frame p-3">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="aspect-square w-full object-contain"
        />
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <h1>{item.title}</h1>
          <p>{"Owner: " + item.ownerName}</p>
          <p>{"Likes: " + item.likeCount}</p>
        </div>
        <PopularityInfo />
        <p className="rounded-lg bg-auction p-2 text-center">
          {item.auctionSummary ? "In Auction" : "Not in Auction"}
        </p>
        <BidHistory />
        <BidPanel />
        {item.isMine && !item.auctionSummary && (
          <StartAuctionForm itemId={item.id} />
        )}
      </div>
    </div>
  );
};
