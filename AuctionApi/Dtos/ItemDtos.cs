namespace AuctionApi.Dtos;

public record AuctionSummaryDto(int Id, int? LatestBid, DateTime EndsAt);

public record ItemCardDto(
    int Id,
    string Title,
    string ImageUrl,
    string OwnerName,
    int Popularity,
    int LikeCount,
    AuctionSummaryDto? AuctionSummary
);

public record ItemDetailsDto(
    int Id,
    string Title,
    string ImageUrl,
    string OwnerName,
    int Popularity,
    int LikeCount,
    AuctionSummaryDto? Auction,
    bool IsMine,
    bool LikedByMe
);
