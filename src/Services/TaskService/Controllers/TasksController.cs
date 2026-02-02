using System.Security.Claims;
using Workly.Tasks.API.Domain;
using Workly.Tasks.API.Infrastructure.Data;
using Workly.Tasks.API.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Workly.Tasks.API.Controllers;

[ApiController]
[Route("api/tasks")]
[Authorize]
public class TasksController : ControllerBase
{
    private readonly TasksDbContext _context;

    public TasksController(TasksDbContext context)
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

        return Guid.Empty;
    }

    [HttpGet]
    public async Task<IActionResult> GetByBoard([FromQuery] Guid boardId)
    {
        var tenantId = GetTenantId();

        // Filters tasks by board and tenant for data isolation
        var tasks = await _context.Tasks
            .Where(t => t.BoardId == boardId && t.TenantId == tenantId)
            .ToListAsync();

        return Ok(tasks);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateTaskRequest request)
    {
        var task = new TaskItem
        {
            Title = request.Title,
            Description = request.Description ?? "",
            Status = request.Status ?? "To Do",
            BoardId = request.BoardId,
            TenantId = GetTenantId(),

            // Additional task metadata
            Urgency = request.Urgency ?? "Medium",
            EstimatedHours = request.EstimatedHours ?? 0
        };

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        return Ok(task);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var tenantId = GetTenantId();
        var task = await _context.Tasks
            .FirstOrDefaultAsync(t => t.Id == id && t.TenantId == tenantId);

        if (task == null) return NotFound();

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] UpdateTaskStatusRequest request)
    {
        var tenantId = GetTenantId();
        var task = await _context.Tasks
             .FirstOrDefaultAsync(t => t.Id == id && t.TenantId == tenantId);

        if (task == null) return NotFound();

        task.Status = request.Status;
        await _context.SaveChangesAsync();
        return Ok(task);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] CreateTaskRequest request)
    {
        var tenantId = GetTenantId();
        var task = await _context.Tasks
             .FirstOrDefaultAsync(t => t.Id == id && t.TenantId == tenantId);

        if (task == null) return NotFound();

        // Updates task fields
        task.Title = request.Title;
        task.Description = request.Description ?? "";
        task.Urgency = request.Urgency ?? "Medium";
        task.EstimatedHours = request.EstimatedHours ?? 0;

        // Updates status only when provided
        if (!string.IsNullOrEmpty(request.Status))
            task.Status = request.Status;

        await _context.SaveChangesAsync();
        return Ok(task);
    }
}
