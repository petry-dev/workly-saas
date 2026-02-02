using System.Security.Claims;
using Microsoft.AspNetCore.Http;

namespace Workly.Core.Tenancy;

public class CurrentTenantService : ICurrentTenantService
{
    private readonly IHttpContextAccessor _httpContextAccessor;
    private Guid? _currentTenant;

    public CurrentTenantService(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    public Guid? TenantId
    {
        get
        {
            if (_currentTenant.HasValue) return _currentTenant.Value;

            var context = _httpContextAccessor.HttpContext;
            if (context?.User.Identity?.IsAuthenticated == true)
            {
                // Retrieves tenant identifier from authenticated user claims
                var tenantClaim = context.User.FindFirst("tenantid");
                if (tenantClaim != null && Guid.TryParse(tenantClaim.Value, out var parsedId))
                {
                    return parsedId;
                }
            }
            return null;
        }
    }

    public void SetTenant(Guid tenantId)
    {
        _currentTenant = tenantId;
    }
}
