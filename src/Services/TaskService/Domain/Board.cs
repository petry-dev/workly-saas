using Workly.Core.Domain;

namespace Workly.Tasks.API.Domain;

public class Board : BaseEntity, ITenantEntity
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty; 
    public Guid TenantId { get; set; }
}