using AuctionApi.Models;
using Microsoft.EntityFrameworkCore;

namespace AuctionApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Item> Items => Set<Item>();
    public DbSet<Like> Likes => Set<Like>();
    public DbSet<Auction> Auctions => Set<Auction>();
    public DbSet<Bid> Bids => Set<Bid>();

    public DbSet<ItemView> ItemViews => Set<ItemView>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasIndex(u => u.ClerkId).IsUnique();

        modelBuilder
            .Entity<Item>()
            .HasOne(i => i.Owner)
            .WithMany(u => u.Items)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Like>().HasKey(l => new { l.UserId, l.ItemId });

        modelBuilder
            .Entity<Auction>()
            .HasIndex(a => a.ItemId)
            .IsUnique()
            .HasFilter("[IsSettled] = 0");
    }
}
