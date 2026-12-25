public record StartAuctionRequest(int StartPrice, int DurationMinutes);

public record PlaceBidRequest(int Amount);

public record AuctionSummaryDto(int Id, int? LatestBid, DateTime EndsAt);

public record AuctionSummaryDtoNew(
    int Id,
    int itemId,
    int? LatestBid,
    string latestBidder,
    DateTime EndsAt
);
