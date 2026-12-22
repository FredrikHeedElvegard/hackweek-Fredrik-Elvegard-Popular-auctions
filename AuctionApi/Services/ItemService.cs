using AuctionApi.Dtos;
using AuctionApi.Models;
using AuctionApi.Repositories;
using Microsoft.EntityFrameworkCore;

namespace AuctionApi.Services;

public class ItemService
{
    private readonly ItemRepository _itemRepository;
    private readonly UserRepository _userRepository;

    public ItemService(ItemRepository itemRepository, UserRepository userRepository)
    {
        _itemRepository = itemRepository;
        _userRepository = userRepository;
    }

    // GET api/items: everyone, sorted by popularity
    public async Task<List<ItemCardDto>> GetAllAsync()
    {
        var items = await _itemRepository.GetAllItems();

        return ToCardDtos(items);
    }

    // GET api/items/mine: empty list if the user doesn't exist yet
    public async Task<List<ItemCardDto>> GetMineAsync(string clerkId)
    {
        var items = await _itemRepository.GetItemsByOwner(clerkId);

        return ToCardDtos(items);
    }

    // GET api/items/5: clerkId is null for visitors who aren't signed in
    public async Task<ItemDetailsDto?> GetByIdAsync(int itemId, string? clerkId)
    {
        throw new NotImplementedException();
    }

    // POST api/items/5/like: false if the item or user doesn't exist
    public async Task<bool> LikeAsync(int itemId, string clerkId)
    {
        throw new NotImplementedException();
    }

    // DELETE api/items/5/like
    public async Task<bool> UnlikeAsync(int itemId, string clerkId)
    {
        throw new NotImplementedException();
    }

    private static ItemCardDto ToCardDto(Item item, Auction? auction)
    {
        return new ItemCardDto(
            item.Id,
            item.Title,
            item.ImageUrl,
            item.Owner.UserName,
            item.Likes.Count,
            item.Likes.Count,
            auction != null
                ? new AuctionSummaryDto(auction.Id, auction.CurrentBid, auction.EndsAt)
                : null
        );
    }

    private static List<ItemCardDto> ToCardDtos(List<Item> items)
    {
        var itemDtos = new List<ItemCardDto>();
        foreach (var item in items)
        {
            var currentAuction = item.Auctions.LastOrDefault();
            if (currentAuction != null && currentAuction.EndsAt < DateTime.UtcNow)
            {
                currentAuction = null;
            }
            var itemDto = ToCardDto(item, currentAuction);
            itemDtos.Add(itemDto);
        }
        return itemDtos;
    }

    private static ItemDetailsDto ToDetailsDto(Item item)
    {
        throw new NotImplementedException();
    }
}
