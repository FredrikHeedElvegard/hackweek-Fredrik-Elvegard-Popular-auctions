using System.Text.Json;
using AuctionApi.Models;

namespace AuctionApi;

public record SeedItem(string Title, string Description, string ImageUrl, string Category);

public class SeedItemClient
{
    private readonly List<SeedItem> _seedItems;

    public SeedItemClient()
    {
        var path = Path.Combine(AppContext.BaseDirectory, "Data", "seed-items.json");
        var json = File.ReadAllText(path);
        _seedItems = JsonSerializer.Deserialize<List<SeedItem>>(
            json,
            new JsonSerializerOptions(JsonSerializerDefaults.Web)
        )!;
    }

    public async Task<List<SeedItem>> GetSeedItems(List<Item> currentItems, int seedItemCount)
    {
        var random = new Random();
        var selectedSeedItems = new List<SeedItem>();

        var currentItemTitles = currentItems.Select(i => i.Title);

        var availableSeedItems = _seedItems
            .Where(s => !currentItemTitles.Contains(s.Title))
            .ToList();
        if (availableSeedItems.Count < seedItemCount)
            availableSeedItems = _seedItems.ToList();

        for (int i = 0; i < seedItemCount; i++)
        {
            int index = random.Next(availableSeedItems.Count);
            selectedSeedItems.Add(availableSeedItems[index]);
            availableSeedItems.RemoveAt(index);
        }

        return selectedSeedItems;
    }
}
