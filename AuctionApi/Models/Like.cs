namespace AuctionApi.Models;

public class Like
{
    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public int ItemId { get; set; }
    public Item Item { get; set; } = null!;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}