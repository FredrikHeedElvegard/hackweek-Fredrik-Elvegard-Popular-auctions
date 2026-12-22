using System;
using AuctionApi.Data;

namespace AuctionApi.Repositories;

public class ItemRepository
{
    AppDbContext _dbContext;
    public ItemRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public AppDbContext Context()
    {
        return _dbContext;
    }
}
