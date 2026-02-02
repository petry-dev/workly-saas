using System.Security.Claims;
using Workly.Tasks.API.Domain;
using Workly.Tasks.API.Infrastructure.Data;
using Workly.Tasks.API.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Workly.Tasks.API.Controllers;

[ApiController]
[Route("api/boards")]
[Authorize]
public class BoardsController : ControllerBase
{
    private readonly TasksDbContext _context;

    public BoardsController(TasksDbContext context)
    {
        _context = context;
    }

    // Retrieves tenant identifier from JWT claims
    private Guid GetTenantId()
    {
        var claim = User.FindFirst("tenantid")?.Value
                 ?? User.FindFirst("TenantId")?.Value
                 ?? User.FindFirst("tenant")?.Value;

        if (Guid.TryParse(claim, out var tenantId))
            return tenantId;

        // Returns empty GUID when tenant claim is missing
        return Guid.Empty;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var tenantId = GetTenantId();

        // Ensures tenant-level data isolation
        var boards = await _context.Boards
            .Where(b => b.TenantId == tenantId)
            .ToListAsync();

        return Ok(boards);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var tenantId = GetTenantId();

        // Filters by board identifier and tenant
        var board = await _context.Boards
            .FirstOrDefaultAsync(b => b.Id == id && b.TenantId == tenantId);

        if (board == null) return NotFound();
        return Ok(board);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateBoardRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
            return BadRequest("Título obrigatório.");

        var board = new Board
        {
            Title = request.Title,
            Description = request.Description ?? "",
            TenantId = GetTenantId()
        };

        _context.Boards.Add(board);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = board.Id }, board);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var tenantId = GetTenantId();

        // Deletes entity only if it belongs to the current tenant
        var board = await _context.Boards
            .FirstOrDefaultAsync(b => b.Id == id && b.TenantId == tenantId);

        if (board == null) return NotFound();

        _context.Boards.Remove(board);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] CreateBoardRequest request)
    {
        var tenantId = GetTenantId();
        var board = await _context.Boards
            .FirstOrDefaultAsync(b => b.Id == id && b.TenantId == tenantId);

        if (board == null) return NotFound();

        board.Title = request.Title;
        board.Description = request.Description ?? "";

        await _context.SaveChangesAsync();
        return Ok(board);
    }
}
