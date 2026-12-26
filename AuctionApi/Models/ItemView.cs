using System;

namespace AuctionApi.Models;

public class ItemView
{
    public int Id { get; set; }
    public Item Item { get; set; }

    public int ItemId { get; set; }

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public DateTime ViewedAt { get; set; } = DateTime.UtcNow;
}
