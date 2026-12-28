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

    public async Task<List<SeedItem>> GetSeedItems(int seedItemCount)
    {
        var random = new Random();
        var selectedSeedItems = new List<SeedItem>();

        for (int i = 0; i < seedItemCount; i++)
        {
            int index = random.Next(_seedItems.Count);
            selectedSeedItems.Add(_seedItems[index]);
        }

        return selectedSeedItems;
    }
}
