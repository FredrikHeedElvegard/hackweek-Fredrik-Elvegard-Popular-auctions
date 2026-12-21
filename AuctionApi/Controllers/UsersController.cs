using AuctionApi.Dtos;
using AuctionApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace AuctionApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UsersController : ControllerBase
    {
        private readonly UserService _userService;

        public UsersController(UserService userService)
        {
            _userService = userService;
        }

        [HttpGet("me")]
        public async Task<ActionResult<MeDto>> GetMe()
        {
            var clerkId = User.FindFirst("sub")?.Value;
            var displayName = User.FindFirst("username")?.Value;

            if (clerkId == null || displayName == null)
            {
                return Unauthorized();
            }

            var meDto = await _userService.GetMeAsync(clerkId, displayName);
            return Ok(meDto);
        }
    }
}
