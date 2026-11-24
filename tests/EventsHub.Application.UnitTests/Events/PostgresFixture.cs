using Testcontainers.PostgreSql;

namespace EventsHub.Application.UnitTests.Events;

// INTENCIONAL: este [SetUpFixture] vive en el namespace ...UnitTests.Events.
// NUnit solo lo ejecuta para las pruebas de ese namespace (y sus hijos), así que
// las pruebas de Mapping/ siguen sin necesitar Docker.
[SetUpFixture]
public class PostgresFixture
{
    private static PostgreSqlContainer _postgres = null!;

    /// <summary>Cadena de conexión del contenedor compartido por los handlers.</summary>
    public static string ConnectionString { get; private set; } = null!;

    [OneTimeSetUp]
    public async Task Setup()
    {
        _postgres = new PostgreSqlBuilder("postgres:17-alpine").Build();
        await _postgres.StartAsync();
        ConnectionString = _postgres.GetConnectionString();
    }

    [OneTimeTearDown]
    public async Task TearDown()
    {
        await _postgres.DisposeAsync();
    }
}
