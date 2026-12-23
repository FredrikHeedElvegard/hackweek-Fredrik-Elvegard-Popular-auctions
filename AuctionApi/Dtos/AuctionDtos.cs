public record StartAuctionRequest(int StartPrice, int DurationMinutes);

public record PlaceBidRequest(int Amount);

public record AuctionSummariesRequest(List<int> ItemIds);
