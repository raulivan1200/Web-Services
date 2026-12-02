# EventsHub.Api

ASP.NET Core Web API for activities. Controllers send commands and queries to
MediatR handlers in `EventsHub.Application`. The handlers use EF Core with
PostgreSQL. At startup, the API applies migrations and seeds sample activities
for an empty database.

## Endpoints

| Method | Path                      | Success response               |
| ------ | ------------------------- | ------------------------------ |
| GET    | `/api/v1/events`          | `200`, list of events          |
| GET    | `/api/v1/events/{id}`     | `200`, event                   |
| POST   | `/api/v1/events`          | `200`, ID of the created event |
| PUT    | `/api/v1/events`          | `204`                          |
| DELETE | `/api/v1/events/{id}`     | `200`, empty response          |
| GET    | `/api/v1/weatherforecast` | `200`, sample forecast         |

Looking up, editing or deleting a missing event returns `404`.

## Running and testing

Follow the [repository quick start](../../README.md#run-with-docker) to
start the API at http://localhost:5000.
Use `dotnet test EventsHub.slnx` for the NUnit suites with Docker running for Testcontainers
and the [Bruno collection](../../tests/EventsHub.IntegrationTests) for HTTP tests
against the running API.

See [EventsHub.OpenApi](../EventsHub.OpenApi/README.md) for the specification
and generated client.
