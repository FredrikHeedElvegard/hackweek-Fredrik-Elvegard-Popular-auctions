using System;
using AuctionApi.Models;

namespace AuctionApi;

public class SeedItemClient
{
    HttpClient _httpClient;
    public SeedItemClient(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<List<Item>> GetSeedItems(int seedItemCount)
    {
        /*  var response = await _httpClient.GetAsync("https://raw.githubusercontent.com/ClerkieHQ/hackweek-projects/main/popular-auctions/seed-items.json");
         response.EnsureSuccessStatusCode();
         var seedItems = await response.Content.ReadFromJsonAsync<List<Item>>();
         return seedItems ?? new List<Item>(); */
    }

}
