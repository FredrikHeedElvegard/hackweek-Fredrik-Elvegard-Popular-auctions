using AuctionApi.Dtos;
using AuctionApi.Models;
using AuctionApi.Repositories;
using Microsoft.EntityFrameworkCore;

namespace AuctionApi.Services;

public class ItemService
{
    private readonly ItemRepository _itemRepository;
    private readonly AuctionService _auctionService;
    private readonly UserRepository _userRepository;

    public ItemService(
        ItemRepository itemRepository,
        AuctionService auctionService,
        UserRepository userRepository
    )
    {
        _itemRepository = itemRepository;
        _auctionService = auctionService;
        _userRepository = userRepository;
    }

    // GET api/items: everyone, sorted by popularity
    public async Task<List<ItemCardDto>> GetAllAsync()
    {
        var itemsWithPopularities = await _itemRepository.GetAllItemsWithPopularity();
        var items = itemsWithPopularities
            .OrderByDescending(ip => ip.Item2)
            .Select(ip => ip.Item1)
            .ToList();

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
            item.Description,
            item.ImageUrl,
            item.Owner.UserName,
            item.Likes.Count,
            item.Likes.Count,
            null,
            isMine,
            likedByMe
        );
    }

    // GET api/items/popularity
    public async Task<List<ItemPopularityDto>> GetPopularityAsync()
    {
        return await _itemRepository.GetItemPopularities();
    }

    // POST api/items/5/like: false if the item or user doesn't exis

    private static List<ItemCardDto> ToCardDtos(List<Item> items)
    {
        var itemDtos = new List<ItemCardDto>();
        foreach (var item in items)
        {
            var itemDto = ToCardDto(item);
            itemDtos.Add(itemDto);
        }
        return itemDtos;
    }

    private static ItemCardDto ToCardDto(Item item)
    {
        return new ItemCardDto(item.Id, item.Title, item.ImageUrl, item.Owner.UserName, 0, 0, null);
    }

    public async Task ReportViewItem(int itemId, string clerkId)
    {
        var user = await _userRepository.TryFindUser(clerkId);

        var item = await _itemRepository.GetItemById(itemId);
        if (user == null || item == null || item.OwnerId == user.Id)
            return;

        await _itemRepository.AddView(itemId, user.Id);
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
