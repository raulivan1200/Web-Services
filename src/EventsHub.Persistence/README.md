# EventsHub.Persistence

EF Core data access for events. The API configures the database provider
with Npgsql using the `DefaultConnection` connection string. Docker Compose
supplies the connection to its PostgreSQL service.

- `AppDbContext.cs` provides the `Events` set.
- `Migrations/` contains the EF Core PostgreSQL migrations.
- `DbInitializer.cs` inserts sample events when the database is empty.

The API applies migrations and seeds the database at startup. PostgreSQL
tests start independent databases using Testcontainers.
