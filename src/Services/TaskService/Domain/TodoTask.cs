using Workly.Core.Domain;

namespace Workly.Tasks.API.Domain;

public class TodoTask : BaseEntity, ITenantEntity
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Status { get; set; } = "To Do"; // Workflow status (e.g., To Do, Doing, Done)

    public Guid BoardId { get; set; }
    public Board? Board { get; set; }

    public Guid TenantId { get; set; } // Required for tenant-level data isolation
}
