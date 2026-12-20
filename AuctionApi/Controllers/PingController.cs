using AuctionApi.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuctionApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PingController : ControllerBase
{
    AppDbContext context;
    public PingController(AppDbContext context)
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


    [Authorize]
    [HttpGet("auth")]
    public IActionResult GetAuth() =>
    Ok(new { message = "You are logged in", userId = User.FindFirst("sub")?.Value });

    [HttpGet("admin-only")]
    [Authorize("is-admin")]
    public IActionResult GetAdmin() =>
        Ok(new { message = "You are an admin", userId = User.FindFirst("sub")?.Value });
}