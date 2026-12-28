namespace AuctionApi.Models;

public class Item
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public required string ImageUrl { get; set; }
    public required string Description { get; set; }
    public int LikeCount { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int OwnerId { get; set; }
    public User Owner { get; set; } = null!;

    public List<Like> Likes { get; set; } = [];
    public List<Auction> Auctions { get; set; } = [];

    public List<ItemView> Views { get; set; } = [];
}
