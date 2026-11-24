using EventsHub.Persistence;
using Microsoft.EntityFrameworkCore;
using Testcontainers.PostgreSql;

namespace EventsHub.Api.UnitTests;

[SetUpFixture]
public class GlobalTestSetup
{
    private static PostgreSqlContainer _postgres = null!;

    public static AppDbContext AppDbContext { get; private set; } = null!;

    [OneTimeSetUp]
    public async Task Setup()
    {
        // Levanta PostgreSQL en un contenedor efímero (puerto aleatorio, credenciales generadas)
        _postgres = new PostgreSqlBuilder("postgres:17-alpine").Build();
        await _postgres.StartAsync();

        DbContextOptions<AppDbContext> options =
            new DbContextOptionsBuilder<AppDbContext>()
                .UseNpgsql(_postgres.GetConnectionString())
                .Options;
        AppDbContext = new AppDbContext(options);

        // Aplica las migraciones REALES y siembra, igual que antes
        await AppDbContext.Database.MigrateAsync();
        await DbInitializer.SeedDataAsync(AppDbContext);
    }

    [OneTimeTearDown]
    public async Task TearDown()
    {
        await AppDbContext.DisposeAsync();
        await _postgres.DisposeAsync();
    }
}
