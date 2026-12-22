public record StartAuctionRequest(int StartPrice, int DurationMinutes);

public record PlaceBidRequest(int Amount);
