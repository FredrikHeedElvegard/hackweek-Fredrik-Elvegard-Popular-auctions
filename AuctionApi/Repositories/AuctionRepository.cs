using System;
using AuctionApi.Data;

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
}
