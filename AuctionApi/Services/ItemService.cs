using AuctionApi.Dtos;
using AuctionApi.Models;
using AuctionApi.Repositories;
using Microsoft.EntityFrameworkCore;

namespace AuctionApi.Services;

public class ItemService
{
    private readonly ItemRepository _itemRepository;
    private readonly AuctionService _auctionService;

    public ItemService(ItemRepository itemRepository, AuctionService auctionService)
    {
        _itemRepository = itemRepository;
        _auctionService = auctionService;
    }

    // GET api/items: everyone, sorted by popularity
    public async Task<List<ItemCardDto>> GetAllAsync()
    {
        var items = await _itemRepository.GetAllItems();
        foreach (var item in items)
            await _auctionService.SettleIfEndedAsync(item.Auctions.LastOrDefault());

        return ToCardDtos(items);
    }

    // GET api/items/mine: empty list if the user doesn't exist yet
    public async Task<List<ItemCardDto>> GetMineAsync(string clerkId)
    {
        var items = await _itemRepository.GetItemsByOwner(clerkId);
        foreach (var item in items)
            await _auctionService.SettleIfEndedAsync(item.Auctions.LastOrDefault());

        return ToCardDtos(items);
    }

    // GET api/items/5: clerkId is null for visitors who aren't signed in
    public async Task<ItemDetailsDto?> GetByIdAsync(int itemId, string? clerkId)
    {
        var item = await _itemRepository.GetItemById(itemId);
        if (item == null)
            return null;

        await _auctionService.SettleIfEndedAsync(item.Auctions.LastOrDefault());

        var isMine = clerkId != null && item.Owner.ClerkId == clerkId;
        bool likedByMe = item.Likes.FirstOrDefault(l => l.User.ClerkId == clerkId) != null;
        return new ItemDetailsDto(
            itemId,
            item.Title,
            item.ImageUrl,
            item.Owner.UserName,
            item.Likes.Count,
            item.Likes.Count,
            GetAuctionSummary(item),
            isMine,
            likedByMe
        );
    }

    // POST api/items/5/like: false if the item or user doesn't exis

    private static List<ItemCardDto> ToCardDtos(List<Item> items)
    {
        var itemDtos = new List<ItemCardDto>();
        foreach (var item in items)
        {
            var itemDto = ToCardDto(item, GetAuctionSummary(item));
            itemDtos.Add(itemDto);
        }
        return itemDtos;
    }

    private static AuctionSummaryDto? GetAuctionSummary(Item item)
    {
        var currentAuction = item.Auctions.LastOrDefault();
        if (currentAuction == null)
            return null;
        if (currentAuction.EndsAt < DateTime.UtcNow)
            return null;

        return new AuctionSummaryDto(
            currentAuction.Id,
            currentAuction.CurrentBid,
            currentAuction.EndsAt
        );
    }

    private static ItemCardDto ToCardDto(Item item, AuctionSummaryDto? auctionSummary)
    {
        return new ItemCardDto(
            item.Id,
            item.Title,
            item.ImageUrl,
            item.Owner.UserName,
            item.Likes.Count,
            item.Likes.Count,
            auctionSummary
        );
    }

    public async Task<bool> LikeAsync(int itemId, string clerkId)
    {
        throw new NotImplementedException();
    }

    // DELETE api/items/5/like
    public async Task<bool> UnlikeAsync(int itemId, string clerkId)
    {
        throw new NotImplementedException();
    }
}
