using Microsoft.EntityFrameworkCore;
using Workly.Tasks.API.Domain;

namespace Workly.Tasks.API.Infrastructure.Data;

public class TasksDbContext : DbContext
{
    public TasksDbContext(DbContextOptions<TasksDbContext> options) : base(options) { }

    public DbSet<Board> Boards { get; set; }
    public DbSet<TaskItem> Tasks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        // Additional model configurations can be defined here if needed
    }
}
