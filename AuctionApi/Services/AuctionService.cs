using AuctionApi.Models;
using AuctionApi.Repositories;
using Microsoft.EntityFrameworkCore;

namespace AuctionApi.Services;

public enum AuctionError
{
    None,
    NotFound,
    NotOwner,
    AlreadyLive,
    AuctionEnded,
    BidTooLow,
    InsufficientBalance,
    OwnItem,
    BidConflict,
}

public record AuctionResult(AuctionError Error, AuctionSummaryDtoNew? Auction = null);

public class AuctionService
{
    private readonly AuctionRepository _auctionRepository;
    private readonly ItemRepository _itemRepository;
    private readonly UserRepository _userRepository;

    public AuctionService(
        AuctionRepository auctionRepository,
        ItemRepository itemRepository,
        UserRepository userRepository
    )
    {
        _auctionRepository = auctionRepository;
        _itemRepository = itemRepository;
        _userRepository = userRepository;
    }

    public async Task<List<AuctionSummaryDtoNew>> GetAuctionSummariesAsync(List<int> itemIds)
    {
        var auctions = await _auctionRepository.GetActiveAuctionsByItemIds(itemIds);
        return auctions.Select(a => ToSummaryDtoNew(a)).ToList();
    }

    public async Task<AuctionResult> StartAuctionAsync(
        int itemId,
        string clerkId,
        StartAuctionRequest request
    )
    {
        var item = await _itemRepository.GetItemById(itemId);
        if (item == null)
            return new AuctionResult(AuctionError.NotFound);
        if (item.Owner.ClerkId != clerkId)
            return new AuctionResult(AuctionError.NotOwner);
        if (item.Auctions.Any(a => a.EndsAt > DateTime.UtcNow || a.IsSettled == false))
            return new AuctionResult(AuctionError.AlreadyLive);

        item.Auctions.Add(
            new Auction
            {
                EndsAt = DateTime.UtcNow.AddMinutes(request.DurationMinutes),
                StartPrice = request.StartPrice,
            }
        );

        try
        {
            await _auctionRepository.SaveChangesAsync();
        }
        catch (DbUpdateException)
        {
            return new AuctionResult(AuctionError.AlreadyLive);
        }

        var auction = item.Auctions.Last();
        return new AuctionResult(AuctionError.None, ToSummaryDtoNew(auction));
    }

    // POST api/auctions/12/bids
    // Takes the coins from the bidder, refunds the previous highest bidder
    public async Task<AuctionResult> PlaceBidAsync(
        int auctionId,
        string clerkId,
        PlaceBidRequest request
    )
    {
        var auction = await _auctionRepository.GetAuctionWithOwnerAndBids(auctionId);
        var user = await _userRepository.TryFindUser(clerkId);
        if (auction == null)
            return new AuctionResult(AuctionError.NotFound);
        if (user == null)
            return new AuctionResult(AuctionError.NotFound);
        if (user.Id == auction.Item.OwnerId)
            return new AuctionResult(AuctionError.OwnItem);
        if (auction.EndsAt <= DateTime.UtcNow)
            return new AuctionResult(AuctionError.AuctionEnded);
        if (request.Amount <= 0)
            return new AuctionResult(AuctionError.BidTooLow);
        if (auction.CurrentBid != null && request.Amount <= auction.CurrentBid)
            return new AuctionResult(AuctionError.BidTooLow);
        if (user.Balance < request.Amount)
            return new AuctionResult(AuctionError.InsufficientBalance);

        if (auction.CurrentBidder != null)
            auction.CurrentBidder.Balance += auction.CurrentBid!.Value;

        user.Balance -= request.Amount;
        auction.CurrentBid = request.Amount;
        auction.CurrentBidder = user;
        auction.CurrentBidderId = user.Id;
        auction.Bids.Add(new Bid { Amount = request.Amount, User = user });

        if (TestSettings.DelayBidsForTestingConcurrency)
            await Task.Delay(TestSettings.DelayBidsMiliSeconds);

        try
        {
            await _auctionRepository.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            return new AuctionResult(AuctionError.BidConflict);
        }

        return new AuctionResult(AuctionError.None, ToSummaryDtoNew(auction));
    }

    // Settle-on-read: ItemService calls this for each auction it loads.
    // If ended and not settled: winner gets the item, seller gets the coins.
    public async Task SettleIfEndedAsync(Auction? auction)
    {
        if (auction == null)
            return;
        if (auction.IsSettled || auction.EndsAt > DateTime.UtcNow)
            return;

        if (auction.CurrentBid == null)
        {
            auction.IsSettled = true;
            await _auctionRepository.SaveChangesAsync();
            return;
        }

        auction.Item.Owner.Balance += auction.CurrentBid.Value;
        auction.Item.Owner = auction.CurrentBidder!;
        auction.IsSettled = true;
        await _auctionRepository.SaveChangesAsync();
    }

    public static AuctionSummaryDtoNew ToSummaryDtoNew(Auction auction)
    {
        return new AuctionSummaryDtoNew(
            auction.Id,
            auction.ItemId,
            auction.CurrentBid,
            auction.CurrentBidder == null ? "" : auction.CurrentBidder.UserName,
            auction.EndsAt
        );
    }
}
