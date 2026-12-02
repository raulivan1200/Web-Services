# EventsHub Architecture

The React frontend uses Axios and React Query to send requests to the .NET 10
API. MediatR dispatches each request to an application handler. The handler
reads or writes `Event` records with EF Core and SQLite.

```mermaid
flowchart LR
  Web["React / Vite"] -->|"HTTP /api/v1/events"| Api["ASP.NET Core controllers"]
  Api -->|"MediatR"| App["Application handlers"]
  App --> Persistence["EF Core AppDbContext"]
  Persistence --> Db[("SQLite")]
  App --> Domain["Event"]
  Persistence --> Domain
  OpenApi["OpenAPI generation"] -.-> Api
```

- **API** maps routes and status codes. Missing activities return `404`.
- **Application** implements commands to create, edit and delete activities
  and queries to list activities or fetch one by ID.
- **Domain** defines the `Event` entity, also used as the API payload.
- **Persistence** defines the EF Core context, migrations and sample data.
  The API migrates the database at startup and seeds it when it is empty.
- **OpenAPI** hosts specification and client generation separately from the
  application runtime.

During local development, Vite serves the frontend over HTTPS on port 3000
and the API listens on port 5001. SQLite stores data in a local database file.

See the [root README](../README.md) for startup and test commands.
