using System;
using AuctionApi.Data;
using AuctionApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Query;

namespace AuctionApi.Repositories;

public class AuctionRepository
{
    AppDbContext _dbContext;

    public AuctionRepository(AppDbContext context)
    {
        _dbContext = context;
    }

    public async Task SaveChangesAsync()
    {
        await _dbContext.SaveChangesAsync();
    }

    public async Task<List<Auction>> GetActiveAuctionsByItemIds(List<int> itemIds)
    {
        return await _dbContext
            .Auctions.Include(a => a.CurrentBidder)
            .Where(a => itemIds.Contains(a.ItemId) && a.EndsAt > DateTime.UtcNow)
            .ToListAsync();
    }

    public async Task<Auction?> GetAuctionWithOwnerAndBids(int auctionId)
    {
        return await _dbContext
            .Auctions.Include(a => a.Bids)
            .Include(a => a.CurrentBidder)
            .Include(a => a.Item)
                .ThenInclude(i => i.Owner)
            .FirstOrDefaultAsync(a => a.Id == auctionId);
    }
}
