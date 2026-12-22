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
            .Include(i=> i.Likes)
            .Include(i => i.Owner)
            .ToListAsync();
    }
}
