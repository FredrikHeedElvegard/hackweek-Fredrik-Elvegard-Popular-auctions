namespace AuctionApi.Dtos;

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
    string Description,
    string ImageUrl,
    string OwnerName,
    int Popularity,
    int LikeCount,
    AuctionSummaryDto? AuctionSummary,
    bool IsMine,
    bool LikedByMe
);

public record ItemPopularityDto(int ItemId, int Popularity);
