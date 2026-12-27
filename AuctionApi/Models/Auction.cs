using System.ComponentModel.DataAnnotations;

namespace AuctionApi.Models;

public class Auction
{
    public int Id { get; set; }
    public int StartPrice { get; set; }

    [ConcurrencyCheck]
    public int? CurrentBid { get; set; }
    public DateTime EndsAt { get; set; }
    public bool IsSettled { get; set; }

    public int ItemId { get; set; }
    public Item Item { get; set; } = null!;

    public int? CurrentBidderId { get; set; }
    public User? CurrentBidder { get; set; }

    public List<Bid> Bids { get; set; } = [];
}
