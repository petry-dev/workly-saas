using Workly.Core.Domain;

namespace Workly.Tasks.API.Domain;

public class TaskItem : BaseEntity, ITenantEntity
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Status { get; set; } = "To Do";

    // Task prioritization and effort estimation
    public string Urgency { get; set; } = "Medium"; // Possible values: Low, Medium, High, Critical
    public int EstimatedHours { get; set; } = 0;

    public Guid BoardId { get; set; }
    public Guid TenantId { get; set; }
}
