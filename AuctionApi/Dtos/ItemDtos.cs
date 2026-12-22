namespace AuctionApi.Dtos;

public record AuctionSummaryDto(
    int Id,
    int? LatestBid,
    DateTime EndsAt,
    bool IsLive
);

public record ItemCardDto(
    int Id,
    string Title,
    string ImageUrl,
    string OwnerName,
    int Popularity,
    int LikeCount,
    AuctionSummaryDto? Auction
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