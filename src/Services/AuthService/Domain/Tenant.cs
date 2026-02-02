using Workly.Core.Domain;

namespace Workly.Auth.API.Domain;

public class Tenant : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Plan { get; set; } = "Free"; // Subscription plan (e.g., Free, Pro, Enterprise)

    // Navigation property
    public ICollection<User> Users { get; set; } = new List<User>();
}
