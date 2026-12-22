import { createFileRoute } from "@tanstack/react-router";
import { MockBox } from "../components/MockBox";
import { AuctionSummary } from "../components/auction/AuctionSummary";
import { BidHistory } from "../components/auction/BidHistory";
import { StartAuctionForm } from "../components/auction/StartAuctionForm";
import { BidPanel } from "../components/auction/BidPanel";
import { PopularityInfo } from "../components/items/PopularityInfo";
import { useQuery } from "@tanstack/react-query";

export const Route = createFileRoute("/items/$id")({
  component: () => ItemDetails({ id: "1" }),
});

const ItemDetails = ({ id }: { id: string }) => {
  const { data, isLoading, error, isSuccess } = useQuery({
    queryKey: ["myItem"],
    queryFn: fetchMyItem,
    staleTime: Infinity,
  });

  return (
    <div className="grid grid-cols-2 gap-6">
      <MockBox name="Popularity frame">
        <MockBox name="Item picture" className="aspect-square" />
      </MockBox>
      <div className="flex flex-col gap-3">
        <MockBox name="Title, owner, likes" className="h-20" />
        <PopularityInfo />
        <AuctionSummary />
        <BidHistory />
        <BidPanel />
        <StartAuctionForm />
      </div>
    </div>
  );
};
