using System;
using AuctionApi.Data;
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
}
