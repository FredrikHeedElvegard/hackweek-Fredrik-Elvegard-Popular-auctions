using AuctionApi.Dtos;
using AuctionApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuctionApi.Controllers;

[ApiController]
[Route("api/items")]
public class ItemsController : ControllerBase
{
    private readonly ItemService _itemService;

    public ItemsController(ItemService itemService)
    {
        _itemService = itemService;
    }

    // GET api/items
    [HttpGet]
    public async Task<ActionResult<List<ItemCardDto>>> GetAll()
    {
        return await _itemService.GetAllAsync();
    }

    // GET api/items/mine
    [HttpGet("mine")]
    [Authorize]
    public async Task<ActionResult<List<ItemCardDto>>> GetMine()
    {
        string? clerkId = User.FindFirst("sub")?.Value;
        if (clerkId == null)
        {
            return Unauthorized();
        }

        return await _itemService.GetMineAsync(clerkId);
    }

    // GET api/items/5
    [HttpGet("{id:int}")]
    public async Task<ActionResult<ItemDetailsDto>> GetById(int id)
    {
        string? clerkId = User.FindFirst("sub")?.Value;
        var itemDetailsDto = await _itemService.GetByIdAsync(id, clerkId);
        if (itemDetailsDto == null)
        {
            return NotFound();
        }
        return itemDetailsDto;
    }

    [HttpGet("popularity")]
    public async Task<ActionResult<List<ItemPopularityDto>>> GetPopularity()
    {
        return await _itemService.GetPopularityAsync();
    }

    [HttpPost("{itemId}/views")]
    [Authorize]
    public async Task<IActionResult> ReportViewItem(int itemId)
    {
        string? clerkId = User.FindFirst("sub")?.Value;
        if (clerkId == null)
        {
            return Unauthorized();
        }
        await _itemService.ReportViewItem(itemId, clerkId);
        return Created();
    }

    // POST api/items/5/like
    [HttpPost("{id:int}/like")]
    [Authorize]
    public async Task<IActionResult> Like(int id)
    {
        throw new NotImplementedException();
    }

    // DELETE api/items/5/like
    [HttpDelete("{id:int}/like")]
    [Authorize]
    public async Task<IActionResult> Unlike(int id)
    {
        throw new NotImplementedException();
    }
}
