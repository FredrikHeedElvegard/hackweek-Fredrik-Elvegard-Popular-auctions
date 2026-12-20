namespace AuctionApi.Models;

public class User
{
    public int Id { get; set; }
    public required string ClerkId { get; set; }
    public required string UserName { get; set; }
    public int Balance { get; set; }

    public List<Item> Items { get; set; } = [];
}
