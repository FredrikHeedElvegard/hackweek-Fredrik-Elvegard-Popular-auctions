using System;
using AuctionApi.Data;
using AuctionApi.Dtos;
using AuctionApi.Models;
using Microsoft.EntityFrameworkCore;

namespace AuctionApi.Repositories;

public class ItemRepository
{
    AppDbContext _dbContext;

    public ItemRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<List<Item>> GetItemsByOwner(string clerkId)
    {
        return await _dbContext
            .Items.Where(i => i.Owner.ClerkId == clerkId)
            .Include(i => i.Auctions)
                .ThenInclude(a => a.CurrentBidder)
            .Include(i => i.Likes)
            .Include(i => i.Owner)
            .ToListAsync();
    }

    public async Task<List<Item>> GetAllItems()
    {
        return await _dbContext
            .Items.Include(i => i.Auctions)
                .ThenInclude(a => a.CurrentBidder)
            .Include(i => i.Likes)
            .Include(i => i.Owner)
            .ToListAsync();
    }

    public async Task<Item?> GetItemById(int itemId)
    {
        return await _dbContext
            .Items.Include(i => i.Auctions)
                .ThenInclude(a => a.CurrentBidder)
            .Include(i => i.Likes)
            .Include(i => i.Owner)
            .FirstOrDefaultAsync(i => i.Id == itemId);
    }

    public async Task<List<int>> GetAllItemIds()
    {
        return await _dbContext.Items.Select(i => i.Id).ToListAsync();
    }

    public async Task AddView(int itemId, int userId)
    {
        var oneMinuteAgo = DateTime.UtcNow.AddMinutes(-1);

        var recentViews = await _dbContext.ItemViews.CountAsync(v =>
            v.UserId == userId && v.ItemId == itemId && v.ViewedAt > oneMinuteAgo
        );

        if (recentViews >= 10)
            return;

        _dbContext.ItemViews.Add(new ItemView { ItemId = itemId, UserId = userId });
        await _dbContext.SaveChangesAsync();
    }

    public async Task<List<ItemPopularityDto>> GetItemPopularities()
    {
        var cutoff = DateTime.UtcNow.AddSeconds(-30);

        return await _dbContext
            .Items.Select(i => new ItemPopularityDto(
                i.Id,
                3 * i.Views.Count(v => v.ViewedAt > cutoff)
                    + 10 * i.Auctions.SelectMany(a => a.Bids).Count(b => b.PlacedAt > cutoff)
            ))
            .ToListAsync();
    }
}
