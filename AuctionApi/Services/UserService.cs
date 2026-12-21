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
        User? user = await _userRepository.TryFindUser(clerkId);
        if (user == null)
        {
            user = new User
            {
                ClerkId = clerkId,
                UserName = displayName,
                Balance = StartingBalance
            };
            await AddUserSeedItems(user);
            await _userRepository.AddUser(user);
        }
        return new MeDto(user.UserName, user.Balance);
    }

    private async Task AddUserSeedItems(User user)
    {
        throw new NotImplementedException();
    }
}