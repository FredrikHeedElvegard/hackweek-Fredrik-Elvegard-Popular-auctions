using Microsoft.AspNetCore.Mvc;

namespace AuctionApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PingController : ControllerBase
{
    AuctionContext context;
    public PingController(AuctionContext context)
    {
        this.context = context;
    }

    [HttpGet]
    public IActionResult Get() =>
        Ok(new { message = "pong", time = DateTime.UtcNow });

    [HttpGet("db")]
    public async Task<IActionResult> GetDb()
    {
        var canConnect = await context.Database.CanConnectAsync();
        return canConnect
            ? Ok(new { database = "connected" })
            : StatusCode(503, new { database = "unreachable" });
    }
}