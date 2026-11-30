using EventsHub.Domain;
using Microsoft.EntityFrameworkCore;

namespace EventsHub.Persistence;

public class AppDbContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<Event> Events { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Normalize local timestamps to UTC for PostgreSQL; timestamps without an
        // offset are treated as UTC. PostgreSQL timestamps always read back as UTC.
        modelBuilder.Entity<Event>()
            .Property(e => e.Date)
            .HasConversion(
                v => v.Kind == DateTimeKind.Utc
                    ? v
                    : v.Kind == DateTimeKind.Local
                        ? v.ToUniversalTime()
                        : DateTime.SpecifyKind(v, DateTimeKind.Utc),
                v => DateTime.SpecifyKind(v, DateTimeKind.Utc));
    }
}
