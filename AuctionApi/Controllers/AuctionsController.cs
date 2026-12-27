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
    public async Task<ActionResult<AuctionSummaryDtoNew>> StartAuction(
        int itemId,
        StartAuctionRequest request
    )
    {
        string? clerkId = User.FindFirst("sub")?.Value;
        if (clerkId == null)
        {
            return Unauthorized();
        }

        var result = await _auctionService.StartAuctionAsync(itemId, clerkId, request);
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
    public async Task<ActionResult<AuctionSummaryDtoNew>> PlaceBid(
        int auctionId,
        PlaceBidRequest request
    )
    {
        string? clerkId = User.FindFirst("sub")?.Value;
        if (clerkId == null)
        {
            return Unauthorized();
        }

        var result = await _auctionService.PlaceBidAsync(auctionId, clerkId, request);
        return result.Error switch
        {
            AuctionError.None => Ok(result.Auction),
            AuctionError.OwnItem => Forbid(),
            AuctionError.AuctionEnded => BadRequest(),
            AuctionError.BidTooLow => Forbid(),
            AuctionError.NotFound => NotFound(),
            AuctionError.NotOwner => Forbid(),
            AuctionError.InsufficientBalance => Forbid(),
            AuctionError.BidConflict => Conflict(),
            _ => StatusCode(500, new { error = "Unexpected error" }),
        };
    }
}
