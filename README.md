# EventsHub

Final project for ICI Web Services 2026. EventsHub is a React app for browsing,
creating, editing and deleting activities. The backend is an ASP.NET Core
Web API with MediatR and EF Core.

## Run with Docker

Run from the repository root with Docker Engine and Docker Compose v2.
Stop the local Vite server first if it is using port 3000.
Create `.env` from the example on the first run.

```powershell
Copy-Item .env.example .env
docker compose up --build --wait
```

| Service    | Address                             |
| ---------- | ----------------------------------- |
| Web        | http://localhost:3000               |
| API        | http://localhost:5000/api/v1/events |
| PostgreSQL | localhost:5432                      |

Compose starts PostgreSQL, waits for it to accept TCP connections, then starts
the API. The API applies EF Core migrations and seeds sample events. Use
`docker compose down` to stop the stack and keep the database volume.

The [local branch](https://github.com/raulivan1200/Web-Services/tree/parcial03#run-locally) runs with SQLite and the Vite dev server.

## Run the tests

With the .NET 10 SDK installed and Docker running for Testcontainers, run this
from the repository root.

```powershell
dotnet test EventsHub.slnx
```

For HTTP tests, open [the collection](tests/EventsHub.IntegrationTests) in Bruno, select **docker**
and run the whole collection in order against the running stack. It creates
a test activity, checks that an edit preserves its UTC timestamp, deletes it
and verifies the response is `404`.

The CLI command requires Node.js 24 LTS.

```powershell
cd tests/EventsHub.IntegrationTests
npx --yes --package @usebruno/cli@4.4.0 bru run -r --env docker
```

## Project layout

| Path                                                         | Purpose                                                       |
| ------------------------------------------------------------ | ------------------------------------------------------------- |
| [EventsHub.Api](src/EventsHub.Api/README.md)                 | HTTP endpoints for activities and the sample weather forecast |
| [EventsHub.Application](src/EventsHub.Application/README.md) | MediatR commands, queries and handlers                        |
| [EventsHub.Domain](src/EventsHub.Domain/README.md)           | Event entity                                                  |
| [EventsHub.Persistence](src/EventsHub.Persistence/README.md) | EF Core context, migrations and seed data                     |
| [EventsHub.OpenApi](src/EventsHub.OpenApi/README.md)         | OpenAPI specification and generated C# client                 |
| [web](web/README.md)                                         | React, Vite, Material UI, MobX and React Query                |
| [Architecture](docs/Architecture.md)                         | Request flow and project dependencies                         |
