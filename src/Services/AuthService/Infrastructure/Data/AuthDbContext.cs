using Workly.Auth.API.Domain;
using Workly.Core.Domain;
using Workly.Core.Tenancy;
using Microsoft.EntityFrameworkCore;

namespace Workly.Auth.API.Infrastructure.Data;

public class AuthDbContext : DbContext
{
    private readonly ICurrentTenantService _tenantService;

    public AuthDbContext(DbContextOptions<AuthDbContext> options, ICurrentTenantService tenantService) : base(options)
    {
        _tenantService = tenantService;
    }

    public DbSet<Tenant> Tenants { get; set; }
    public DbSet<User> Users { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique();

        // Applies tenant-based query filtering for data isolation
        modelBuilder.Entity<User>().HasQueryFilter(u => u.TenantId == _tenantService.TenantId);
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        foreach (var entry in ChangeTracker.Entries<ITenantEntity>())
        {
            if (entry.State == EntityState.Added && _tenantService.TenantId.HasValue)
            {
                entry.Entity.TenantId = _tenantService.TenantId.Value;
            }
        }
        return base.SaveChangesAsync(cancellationToken);
    }
}
