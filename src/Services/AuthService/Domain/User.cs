using Workly.Core.Domain;

namespace Workly.Auth.API.Domain;

public class User : BaseEntity, ITenantEntity
{
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Role { get; set; } = "Member"; // User role (e.g., Admin, Member)

    // Multitenancy implementation
    public Guid TenantId { get; set; }
    public Tenant? Tenant { get; set; }
}
