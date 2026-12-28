using AuctionApi.Dtos;
using AuctionApi.Models;
using AuctionApi.Repositories;

namespace AuctionApi.Services;

public class UserService
{
    private const int StartingBalance = 30000;
    private const int SeedItemCount = 3;

    private readonly UserRepository _userRepository;
    private readonly SeedItemClient _seedItemClient;

    public UserService(UserRepository userRepository, SeedItemClient seedItemClient)
    {
        _userRepository = userRepository;
        _seedItemClient = seedItemClient;
    }

    // Used by GET /users/me
    public async Task<MeDto> GetMeAsync(string clerkId, string displayName)
    {
        var isNewUser = false;
        User? user = await _userRepository.TryFindUser(clerkId);
        if (user == null)
        {
            isNewUser = true;
            user = new User
            {
                ClerkId = clerkId,
                UserName = displayName,
                Balance = StartingBalance,
                Items = (await _seedItemClient.GetSeedItems(SeedItemCount))
                    .Select(seedItem => new Item
                    {
                        Title = seedItem.Title,
                        Description = seedItem.Description,
                        ImageUrl = seedItem.ImageUrl,
                    })
                    .ToList(),
            };
            await _userRepository.AddUser(user);
        }
        return new MeDto(user.UserName, user.Balance, isNewUser);
    }
}
