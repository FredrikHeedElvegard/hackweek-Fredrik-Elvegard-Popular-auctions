using AuctionApi.Dtos;
using AuctionApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuctionApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AuctionsController : ControllerBase
{
    private readonly AuctionService _auctionService;

    public AuctionsController(AuctionService auctionService)
    {
        _auctionService = auctionService;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<AuctionSummaryDtoNew>> GetAuctionSummaries(
        [FromQuery] List<int> itemIds
    )
    {
        var result = await _auctionService.GetAuctionSummariesAsync(itemIds);

        return Ok(result);
    }

    [HttpPost("items/{itemId:int}")]
    public async Task<ActionResult<AuctionSummaryDto>> StartAuction(
        int itemId,
        StartAuctionRequest request
    )
    {
        var result = await _auctionService.StartAuctionAsync(
            itemId,
            User.FindFirst("sub")?.Value!,
            request
        );
        return result.Error switch
        {
            AuctionError.None => Ok(result.Auction),
            AuctionError.NotFound => NotFound(),
            AuctionError.NotOwner => Forbid(),
            AuctionError.AlreadyLive => BadRequest(new { error = "Auction already live" }),
            _ => StatusCode(500, new { error = "Unexpected error" }),
        };
    }

    [HttpPost("{auctionId:int}/bids")]
    public async Task<ActionResult<AuctionSummaryDto>> PlaceBid(
        int auctionId,
        PlaceBidRequest request
    )
    {
        throw new NotImplementedException();
    }
}
