using System.Text.Json;
using AuctionApi.Models;

namespace AuctionApi;

public record SeedItem(string Title, string ImageUrl, string Category);
public class SeedItemClient
{
    private readonly List<SeedItem> _seedItems;

    public SeedItemClient()
    {
        var path = Path.Combine(AppContext.BaseDirectory, "Data", "seed-items.json");
        var json = File.ReadAllText(path);
        _seedItems = JsonSerializer.Deserialize<List<SeedItem>>(json,
            new JsonSerializerOptions(JsonSerializerDefaults.Web))!;
    }
    public async Task<List<Item>> GetSeedItems(int seedItemCount)
    {
        /*  var response = await _httpClient.GetAsync("https://raw.githubusercontent.com/ClerkieHQ/hackweek-projects/main/popular-auctions/seed-items.json");
         response.EnsureSuccessStatusCode();
         var seedItems = await response.Content.ReadFromJsonAsync<List<Item>>();
         return seedItems ?? new List<Item>(); */
    }

}
