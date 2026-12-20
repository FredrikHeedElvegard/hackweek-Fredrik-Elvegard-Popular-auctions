using AuctionApi.Dtos;
using AuctionApi.Models;
using AuctionApi.Repositories;

namespace AuctionApi.Services;

public class UserService
{
    private const int StartingBalance = 30000;
    private const int SeedItemCount = 3;

    private readonly UserRepository _userRepository;

    public UserService(UserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    // Used by GET /users/me
    public async Task<MeDto> GetMeAsync(string clerkId, string displayName)
    {
        throw new NotImplementedException();
    }

    private async Task GiveSeedItemsAsync(User user)
    {
        throw new NotImplementedException();
    }
}