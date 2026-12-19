using Microsoft.EntityFrameworkCore;

namespace AuctionApi;

public class AuctionContext : DbContext
{

    public AuctionContext(DbContextOptions<AuctionContext> opts) : base(opts) { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {

    }
}