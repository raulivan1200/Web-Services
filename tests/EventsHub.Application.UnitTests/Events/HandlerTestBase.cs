using EventsHub.Domain;
using EventsHub.Persistence;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace EventsHub.Application.UnitTests.Events;

/// <summary>
/// Gives every test its own empty PostgreSQL database inside the container shared by the whole project
/// (see <see cref="PostgresFixture"/>), so handler tests never share state and never depend on the
/// seed data used by the API unit tests.
/// </summary>
public abstract class HandlerTestBase
{
    protected AppDbContext Context { get; private set; } = null!;

    [SetUp]
    public async Task BaseSetUp()
    {
        // Same server as the shared container, but a brand-new database named after a GUID.
        var connectionString = new NpgsqlConnectionStringBuilder(PostgresFixture.ConnectionString)
        {
            Database = $"test_{Guid.NewGuid():N}"
        }.ConnectionString;

        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseNpgsql(connectionString)
            .Options;

        Context = new AppDbContext(options);

        // MigrateAsync creates the database if it does not exist and applies the REAL migrations.
        await Context.Database.MigrateAsync();
    }

    [TearDown]
    public async Task BaseTearDown()
    {
        // Drop this test's database so nothing accumulates in the container, then release the context.
        await Context.Database.EnsureDeletedAsync();
        await Context.DisposeAsync();
    }

    protected static Event NewEvent(string? id = null, string title = "Test event") => new()
    {
        Id = id ?? Guid.NewGuid().ToString(),
        Title = title,
        Description = "Test description",
        Category = "music",
        City = "Merida",
        Venue = "Test venue",
        Date = DateTime.UtcNow.AddDays(7),
    };

    /// <summary>
    /// Inserts an event with the given title and detaches it, so the handler under test
    /// loads the row from the database instead of from the change tracker.
    /// </summary>
    protected async Task<Event> SeedAsync(string title)
    {
        var @event = NewEvent(title: title);
        Context.Events.Add(@event);
        await Context.SaveChangesAsync();
        Context.ChangeTracker.Clear();
        return @event;
    }
}
