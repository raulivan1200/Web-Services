# Graph Report - Web-Services  (2026-11-30)

## Corpus Check
- 142 files · ~94,643 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .scss 2, .nswag 1)

## Summary
- 1333 nodes · 2060 edges · 94 communities (75 shown, 19 thin omitted)
- Extraction: 88% EXTRACTED · 12% INFERRED · 0% AMBIGUOUS · INFERRED: 255 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `61a4c5a4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EventsHub.Persistence
- ADDED Requirements
- EventsHub Architecture
- dependencies
- Part 3: Architecture Variants
- Software Testing Fundamentals
- EventsHub.Application.Events.Queries
- EventsHub.Domain.csproj
- Task
- Git in Practice Guide
- compilerOptions
- devDependencies
- compilerOptions
- MappingProfilesTests.DocumentedExample_MapsLocationFromCityAndVenue
- https
- Guía de implementación con contenedores (Docker + PostgreSQL + Testcontainers)
- EventsHub.OpenApi
- EventsControllerTests.cs
- InitialCreate
- main.tsx
- Loading Strategies (Eager/Explicit/Lazy)
- tsconfig.json
- Revisión técnica del segundo parcial
- Part 5: Practice
- 14. Event Sourcing — Advanced
- Part 2: Core Building Blocks
- Clean Architecture Fundamentals
- settings
- settings
- settings
- settings
- settings
- AppDbContext
- Handler
- Routes.tsx
- MapperTests
- TypeMap
- Requirements
- openspec-explore/SKILL.md
- explore.md
- Handler
- MappingProfiles
- 20260828131904_InitialCreate.Designer.cs
- Design
- Profile
- settings
- Decisions
- 19. Implementing the dispatching pipeline — Intermediate
- settings
- @mui/material
- 21. CQRS in Web APIs — Intermediate
- 23. Evolving toward CQRS — Advanced
- 13. Domain events and integration events — Intermediate
- Part 1: Foundations
- 9. Validation and error handling — Intermediate
- @eslint/js
- Part 1: .NET + npm in the same repo (e.g. EventsHub)
- Part 3: npm only, `package.json` in the repo root (Husky v9)
- Part 4: npm only, `package.json` in a subfolder (Husky v9)
- Part 2: .NET only (Husky.Net)
- Profile
- package.json
- eslint.config.js
- ActivityCard.tsx
- CreateEventTests.Handle_WhenIdAlreadyExists_ThrowsDbUpdateException
- Handler
- vite.config.ts
- Handler
- opencollection.yml
- Revisión Técnica — Proyecto Final: ICI Web Services 2026
- Event
- EventsHub.Application.Core.Mapping
- info
- info
- scripts
- variables
- husky-setup.md
- task-runner.json
- lint-staged
- overrides
- AGENTS.md
- ActivityDetailsChat.tsx

## God Nodes (most connected - your core abstractions)
1. `Event` - 45 edges
2. `TypeMap` - 25 edges
3. `AppDbContext` - 24 edges
4. `Mapper` - 21 edges
5. `EventsControllerTests` - 21 edges
6. `MapperTests` - 19 edges
7. `HandlerTestBase` - 18 edges
8. `PersonView` - 18 edges
9. `compilerOptions` - 18 edges
10. `@mui/material` - 18 edges

## Surprising Connections (you probably didn't know these)
- `Hardcoded API URL in App.tsx (no env base URL)` --semantically_similar_to--> `Bruno env local: baseUrl = https://localhost:5001/api/v1`  [INFERRED] [semantically similar]
  web/README.md → tests/EventsHub.IntegrationTests/environments/local.yml
- `Paso A.1 — Reemplazar el paquete del provider` --references--> `HandlerTestBase`  [INFERRED]
  docs/guides/ContainersImplementationGuide.md → tests/EventsHub.Application.UnitTests/Events/HandlerTestBase.cs
- `Por qué una base de datos NUEVA por prueba (handlers)` --references--> `GetEventListTests`  [INFERRED]
  docs/guides/ContainersImplementationGuide.md → tests/EventsHub.Application.UnitTests/Events/GetEventListTests.cs
- `7. The Application Layer — Intermediate` --references--> `CreateEvent`  [INFERRED]
  docs/fundamentals/CleanArchitectureFundamentals.md → src/EventsHub.Application/Events/Commands/CreateEvent.cs
- `Impact` --references--> `EventsControllerTests`  [INFERRED]
  openspec/changes/archive/2026-09-29-replace-automapper-with-custom-mapper/proposal.md → tests/EventsHub.Api.UnitTests/Controllers/EventsControllerTests.cs

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **OpenAPI document + NSwag typed client regeneration pipeline** — src_eventshub_openapi_readme_application_part_loading, src_eventshub_openapi_readme_openapi_document, src_eventshub_openapi_readme_nswag_codegen, src_eventshub_openapi_readme_eventshubrpcclient, claude_openapi_client_regeneration [EXTRACTED 1.00]
- **OpenAPI codegen pipeline: doc host -> JSON doc -> NSwag config -> typed client** — docs_guides_openapisetup_eventshub_openapi_host, docs_guides_openapisetup_openapi_document, docs_guides_openapisetup_nswag_config, docs_guides_openapisetup_typed_rpc_client, docs_guides_openapisetup_nswag_local_tool [EXTRACTED 1.00]
- **EF Core tracking and save flow** — docs_fundamentals_dbcontextfundamentals_dbcontext, docs_fundamentals_dbcontextfundamentals_change_tracker, docs_fundamentals_dbcontextfundamentals_entity_states, docs_fundamentals_dbcontextfundamentals_savechanges [EXTRACTED 1.00]
- **Testing pyramid layers** — docs_fundamentals_softwaretestingfundamentals_testing_pyramid, docs_fundamentals_softwaretestingfundamentals_unit_testing, docs_fundamentals_softwaretestingfundamentals_integration_testing, docs_fundamentals_softwaretestingfundamentals_e2e_testing [EXTRACTED 1.00]
- **Event data shape shared across DB, API client, frontend types** — src_eventshub_domain_readme_event_entity, src_eventshub_persistence_readme_initialcreate_migration, src_eventshub_openapi_readme_eventshubrpcclient, web_readme_ambient_types [INFERRED 0.85]
- **Bruno Events CRUD integration suite against EventsController** — tests_eventshub_integrationtests_events_events___list___200, tests_eventshub_integrationtests_events_events___get___200, tests_eventshub_integrationtests_events_events___get___404, tests_eventshub_integrationtests_events_events___create___200, tests_eventshub_integrationtests_events_events___edit___204, tests_eventshub_integrationtests_events_events___delete___200, tests_eventshub_integrationtests_environments_local_baseurl [INFERRED 0.95]

## Communities (94 total, 19 thin omitted)

### Community 0 - "EventsHub.Persistence"
Cohesion: 0.14
Nodes (9): EventsHub.Domain, EventsHub.Persistence, EventsHub.Api.UnitTests, 13. CQRS: Commands vs. Queries — Intermediate, Evidencia del trabajo que ya estaba en la rama, CreateEvent, DeleteEvent, GetEventDetails (+1 more)

### Community 1 - "ADDED Requirements"
Cohesion: 0.07
Nodes (26): ADDED Requirements, Purpose, Requirement: Convention-based member matching, Requirement: Edit behavior is preserved, Requirement: Map into a new destination, Requirement: Map onto an existing destination, Requirement: Nested and collection members, Requirement: Per-member overrides (+18 more)

### Community 2 - "EventsHub Architecture"
Cohesion: 0.05
Nodes (50): graphify skill trigger (/graphify), architecture-docs skill, CORS locked to localhost:3000, EventsHub Project (CLAUDE.md), graphify knowledge graph workflow, OpenAPI typed RPC client regeneration pipeline, docs/ reference write-ups (BackendBuildSteps, DbContextFundamentals, OpenApiSetup, ...), EventsHub Architecture (+42 more)

### Community 3 - "dependencies"
Cohesion: 0.09
Nodes (22): date-fns, @emotion/react, @emotion/styled, @fontsource/roboto, react-calendar, react-dom, sass-embedded, @tanstack/react-query (+14 more)

### Community 4 - "Part 3: Architecture Variants"
Cohesion: 0.17
Nodes (12): 10. Single database, separated models — Intermediate, 11. Separate read and write stores — Advanced, 12. Eventual consistency — Advanced, Design principles, Handling it in the user experience, Part 3: Architecture Variants, Synchronization strategies, The real cost (+4 more)

### Community 5 - "Software Testing Fundamentals"
Cohesion: 0.06
Nodes (32): Startup MigrateAsync + SeedDataAsync (swallowed errors), Testing: in-process unit tests on shared SQLite + Bruno HTTP integration tests, DbContext Fundamentals (EF Core Deep Dive), AddDbContextPool, Change Tracker (snapshot-based), Compiled Queries (EF.CompileQuery), DbContext, DbContext Scoped Lifetime (+24 more)

### Community 6 - "EventsHub.Application.Events.Queries"
Cohesion: 0.23
Nodes (4): EventsHub.Application.UnitTests.Events, EventsHub.Application.Events.Queries, EventsHub.Application.Events.Commands, EventsHub.Application.Core

### Community 7 - "EventsHub.Domain.csproj"
Cohesion: 0.06
Nodes (32): MediatR (14.2.0), Microsoft.AspNetCore.Mvc.NewtonsoftJson (10.0.11), Microsoft.AspNetCore.OpenApi (10.0.11), Microsoft.EntityFrameworkCore.Design (10.0.11), Microsoft.EntityFrameworkCore.Sqlite (10.0.11), Moq (4.20.72), Newtonsoft.Json (13.0.4), NSwag.AspNetCore (14.7.1) (+24 more)

### Community 8 - "Task"
Cohesion: 0.14
Nodes (3): EventsController, EventsControllerTests, Db

### Community 9 - "Git in Practice Guide"
Cohesion: 0.07
Nodes (29): End-to-End Testing, Ice Cream Cone Anti-Pattern, Integration Testing, Test Doubles (Dummy/Stub/Fake/Mock/Spy), Testing Pyramid (Mike Cohn), Unit Testing, Git in Practice Guide, Branch Naming Convention (feature/fix/hotfix/chore) (+21 more)

### Community 10 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 11 - "devDependencies"
Cohesion: 0.15
Nodes (13): @babel/core, lint-staged, prettier, @types/babel__core, @types/react-dom, typescript, devDependencies, @babel/core@^7.29.7 (+5 more)

### Community 12 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 13 - "MappingProfilesTests.DocumentedExample_MapsLocationFromCityAndVenue"
Cohesion: 0.31
Nodes (5): EventSummary, Location, Title, EventSummaryProfile, MappingProfilesTests

### Community 14 - "https"
Cohesion: 0.20
Nodes (9): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, profiles, https (+1 more)

### Community 15 - "Guía de implementación con contenedores (Docker + PostgreSQL + Testcontainers)"
Cohesion: 0.04
Nodes (44): 0. Decisiones de diseño, 1. Prerrequisitos, 2. Parte A — Cambiar de SQLite a PostgreSQL, 3. Parte B — Contenedor del back-end (API), 4. Parte C — Contenedor del front-end (SPA), 5. Parte D — Orquestación con Docker Compose, 7.1 Seguridad básica, 7.2 Problemas frecuentes (+36 more)

### Community 16 - "EventsHub.OpenApi"
Cohesion: 0.22
Nodes (8): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, environmentVariables, launchBrowser, profiles, EventsHub.OpenApi, $schema

### Community 17 - "EventsControllerTests.cs"
Cohesion: 0.22
Nodes (5): EventsHub.Api.UnitTests.Controllers, EventsHub.Api.Controllers, EventsHubBaseController, Mediator, WeatherForecastController

### Community 19 - "main.tsx"
Cohesion: 0.11
Nodes (13): axios, mobx, react, axios@^1.20.0, mobx@^7.1.7, router, agent, CounterStore (+5 more)

### Community 20 - "Loading Strategies (Eager/Explicit/Lazy)"
Cohesion: 0.67
Nodes (3): AsSplitQuery / Cartesian Explosion, Loading Strategies (Eager/Explicit/Lazy), N+1 Query Problem

### Community 22 - "Revisión técnica del segundo parcial"
Cohesion: 0.18
Nodes (9): Base exacta de comparación, Configuración resuelta y límites del alcance, Correcciones realizadas en esta revisión, Desglose de la nota, Entrega indicada en el anuncio, Explicación técnica para defender el avance, Revisión técnica del segundo parcial, Validación ejecutada (+1 more)

### Community 23 - "Part 5: Practice"
Cohesion: 0.17
Nodes (11): 20. Testing CQRS systems — Intermediate, 22. Common pitfalls and anti-patterns — Intermediate, A quick self-check, Appendix: Glossary, CQRS Fundamentals: A Tool-Agnostic Reference Guide, Given / When / Then for aggregates, Guidelines, Part 5: Practice (+3 more)

### Community 24 - "14. Event Sourcing — Advanced"
Cohesion: 0.08
Nodes (24): 14. Event Sourcing — Advanced, 15. Projections and read model rebuilding — Advanced, 16. Outbox pattern and reliable messaging — Advanced, 17. Sagas and process managers — Advanced, 18. Idempotency and concurrency — Advanced, Benefits, Compensation, Concurrency (+16 more)

### Community 25 - "Part 2: Core Building Blocks"
Cohesion: 0.15
Nodes (13): 6. The write side — Intermediate, 7. The read side — Intermediate, 8. Handlers and dispatching — Intermediate, Design guidelines, Design guidelines, Part 2: Core Building Blocks, Pipeline behaviors, Query handlers (+5 more)

### Community 26 - "Clean Architecture Fundamentals"
Cohesion: 0.04
Nodes (48): 10. Project References and Enforcing the Dependency Direction — Intermediate, 11. Dependency Injection and the Composition Root — Intermediate, 12. Repository and Unit of Work — Advanced, 14. MediatR and Pipeline Behaviors — Advanced, 15. The Result Pattern vs. Exceptions — Intermediate, 16. Mapping and DTO Boundaries — Intermediate, 17. Validation with FluentValidation — Intermediate, 18. Logging, Caching, and Authentication / Authorization — Intermediate (+40 more)

### Community 27 - "settings"
Cohesion: 0.09
Nodes (22): http, auth, method, params, url, info, name, seq (+14 more)

### Community 28 - "settings"
Cohesion: 0.09
Nodes (22): http, auth, method, params, url, info, name, seq (+14 more)

### Community 29 - "settings"
Cohesion: 0.09
Nodes (22): http, auth, method, params, url, info, name, seq (+14 more)

### Community 30 - "settings"
Cohesion: 0.09
Nodes (21): data, type, http, auth, body, method, url, info (+13 more)

### Community 31 - "settings"
Cohesion: 0.09
Nodes (21): data, type, http, auth, body, method, url, info (+13 more)

### Community 32 - "AppDbContext"
Cohesion: 0.08
Nodes (21): 6. Parte E — Pruebas con Testcontainers, 8. Checklist de entrega, Notas finales de la Parte E, Paso E.1 — Paquetes (dos proyectos), Paso E.2 — `GlobalTestSetup` de Api.UnitTests (cambio mínimo), Paso E.3 — `PostgresFixture` de Application.UnitTests, Paso E.4 — `HandlerTestBase` sobre PostgreSQL, Paso E.5 — Compilar toda la solución (+13 more)

### Community 33 - "Handler"
Cohesion: 0.44
Nodes (4): Command, Event, Handler, EditEventTests

### Community 34 - "Routes.tsx"
Cohesion: 0.22
Nodes (11): mobx-react-lite, react-router, mobx-react-lite@^5.1.4, App(), NavBar(), MenuItemLink(), Counter, HomePage() (+3 more)

### Community 35 - "MapperTests"
Cohesion: 0.08
Nodes (31): Mapper, ChildDest, Name, ChildSource, Name, Immutable, Name, ParentDest (+23 more)

### Community 36 - "TypeMap"
Cohesion: 0.08
Nodes (17): EventsHub.Api, WeatherForecast, Date, Summary, TemperatureC, TemperatureF, IMemberOptions, MemberOptions (+9 more)

### Community 37 - "Requirements"
Cohesion: 0.07
Nodes (26): object-mapping Specification, Purpose, Requirement: Convention-based member matching, Requirement: Edit behavior is preserved, Requirement: Map into a new destination, Requirement: Map onto an existing destination, Requirement: Nested and collection members, Requirement: Per-member overrides (+18 more)

### Community 38 - "openspec-explore/SKILL.md"
Cohesion: 0.17
Nodes (11): Check for context, Ending Discovery, Guardrails, Handling Different Entry Points, OpenSpec Awareness, Planning a Change, The Stance, What You Don't Have To Do (+3 more)

### Community 39 - "explore.md"
Cohesion: 0.18
Nodes (10): Check for context, Ending Discovery, Guardrails, OpenSpec Awareness, Planning a Change, The Stance, What You Don't Have To Do, What You Might Do (+2 more)

### Community 40 - "Handler"
Cohesion: 0.32
Nodes (4): Paso E.6 — Qué podría comportarse distinto en PostgreSQL, Handler, Query, GetEventListTests

### Community 41 - "MappingProfiles"
Cohesion: 0.19
Nodes (8): Capabilities, Impact, Modified Capabilities, New Capabilities, Proposal, What Changes, Why, MappingProfiles

### Community 43 - "Design"
Cohesion: 0.25
Nodes (8): 1. Namespace and layout, Context, Design, Migration Plan, Open Questions, Risks / Trade-offs, 4. Documentation, EditEvent

### Community 44 - "Profile"
Cohesion: 0.16
Nodes (8): 6. Errors and lifetime, 1. Test project, 2. Mapper core (alongside AutoMapper), 3. Cut over and remove AutoMapper, 5. Final integration check, Tasks, IMapper, MappingServiceCollectionExtensions

### Community 45 - "settings"
Cohesion: 0.11
Nodes (18): http, auth, method, url, info, name, seq, type (+10 more)

### Community 46 - "Decisions"
Cohesion: 0.29
Nodes (7): 2. Compiled delegates per map, 3. Members from the source are matched case-sensitively, 4. Nested and collection members, 5. New-instance creation, 7. Startup wiring, 8. Tests, Decisions

### Community 47 - "19. Implementing the dispatching pipeline — Intermediate"
Cohesion: 0.33
Nodes (6): 19. Implementing the dispatching pipeline — Intermediate, A minimal dispatcher, Building the pipeline, Libraries versus hand-written, Practical guidance, The essential contracts

### Community 48 - "settings"
Cohesion: 0.11
Nodes (18): http, auth, method, url, info, name, seq, type (+10 more)

### Community 49 - "@mui/material"
Cohesion: 0.23
Nodes (12): ActivityDetailPage(), ActivityDetailsHeader(), Props, ActivityDetailsInfo(), Props, ActivityDetailsSidebar(), ActivityForm(), shouldRetryQuery() (+4 more)

### Community 50 - "21. CQRS in Web APIs — Intermediate"
Cohesion: 0.33
Nodes (6): 21. CQRS in Web APIs — Intermediate, Asynchronous commands, Choosing resource styles, Guidelines, Status codes, Verbs and messages

### Community 51 - "23. Evolving toward CQRS — Advanced"
Cohesion: 0.50
Nodes (4): 23. Evolving toward CQRS — Advanced, A staged approach, Decision checkpoints, Migration techniques

### Community 52 - "13. Domain events and integration events — Intermediate"
Cohesion: 0.40
Nodes (5): 13. Domain events and integration events — Intermediate, Domain events, Guidelines, Integration events, Translating between them

### Community 53 - "Part 1: Foundations"
Cohesion: 0.15
Nodes (13): 1. What is CQRS? — General, 2. CQS vs. CQRS — General, 3. The problem CQRS solves — General, 4. Commands, Queries, and Events — General, 5. When to use it and when not to — Intermediate, A useful rule of thumb, Commands, Events (+5 more)

### Community 54 - "9. Validation and error handling — Intermediate"
Cohesion: 0.40
Nodes (5): 9. Validation and error handling — Intermediate, Guidelines, The Result pattern, Types of failure, Where validation belongs

### Community 56 - "Part 1: .NET + npm in the same repo (e.g. EventsHub)"
Cohesion: 0.13
Nodes (15): Optional: add Prettier (code formatting), Part 1: .NET + npm in the same repo (e.g. EventsHub), Skipping hooks (use sparingly), Step 10: Commit the Husky files, Step 11: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Install Husky.Net as a local tool, Step 3: Install the Git hooks (+7 more)

### Community 57 - "Part 3: npm only, `package.json` in the repo root (Husky v9)"
Cohesion: 0.13
Nodes (15): Optional: add Prettier (code formatting), Part 3: npm only, `package.json` in the repo root (Husky v9), Skipping hooks (use sparingly), Step 10: Commit the Husky files, Step 11: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Make sure `package.json` and `.gitignore` exist, Step 3: Install Husky (+7 more)

### Community 58 - "Part 4: npm only, `package.json` in a subfolder (Husky v9)"
Cohesion: 0.14
Nodes (14): Optional: add Prettier (code formatting), Part 4: npm only, `package.json` in a subfolder (Husky v9), Skipping hooks (use sparingly), Step 10: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Install Husky, Step 3: Point the `prepare` script at the subfolder, Step 4: Install the hooks (+6 more)

### Community 69 - "Part 2: .NET only (Husky.Net)"
Cohesion: 0.14
Nodes (14): Part 2: .NET only (Husky.Net), Skipping hooks (use sparingly), Step 10: Commit the Husky files, Step 11: Setup for a new teammate or CI, Step 1: Check prerequisites, Step 2: Create a local tool manifest, Step 3: Install Husky as a local tool, Step 4: Install the Git hooks (+6 more)

### Community 70 - "Profile"
Cohesion: 0.32
Nodes (5): Goals / Non-Goals, IMappingExpression, Profile, Maps, SamplePersonProfile

### Community 71 - "package.json"
Cohesion: 0.15
Nodes (12): babel-plugin-react-compiler, @types/node, @types/react, allowScripts, @parcel/watcher@2.6.0, babel-plugin-react-compiler@^1.0.0, @types/node@^24.13.3, @types/react@^19.2.18 (+4 more)

### Community 72 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): eslint, eslint-config-prettier, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, typescript-eslint, eslint@^9.39.5, eslint-config-prettier@^10.1.8 (+4 more)

### Community 73 - "ActivityCard.tsx"
Cohesion: 0.32
Nodes (8): @mui/icons-material, @mui/material, @mui/icons-material@^9.4.0, ActivityCard(), Props, ActivityDashboard(), ActivityFilters(), ActivityList()

### Community 74 - "CreateEventTests.Handle_WhenIdAlreadyExists_ThrowsDbUpdateException"
Cohesion: 0.22
Nodes (4): Command, Event, Handler, CreateEventTests

### Community 75 - "Handler"
Cohesion: 0.39
Nodes (4): Command, Id, Handler, DeleteEventTests

### Community 76 - "vite.config.ts"
Cohesion: 0.22
Nodes (8): @rolldown/plugin-babel, vite, vite-plugin-mkcert, @vitejs/plugin-react, @rolldown/plugin-babel@^0.2.3, vite@^8.2.2, vite-plugin-mkcert@^2.1.0, @vitejs/plugin-react@^6.1.0

### Community 78 - "Handler"
Cohesion: 0.31
Nodes (4): Handler, Query, Id, GetEventDetailsTests

### Community 79 - "opencollection.yml"
Cohesion: 0.25
Nodes (7): ignore, bundled, extensions, bruno, info, name, opencollection

### Community 80 - "Revisión Técnica — Proyecto Final: ICI Web Services 2026"
Cohesion: 0.29
Nodes (6): 1. Resumen Ejecutivo y Equivalencia Funcional, 2. Auditoría Técnica: Errores Corregidos frente a la Referencia, 3. Estructura de Commits Realizada (Milestones), 4. Evidencia de Verificación Técnica, 5. Datos para el Envío del Correo, Revisión Técnica — Proyecto Final: ICI Web Services 2026

### Community 81 - "Event"
Cohesion: 0.18
Nodes (11): Event, Category, City, Date, Description, Id, IsCancelled, Latitude (+3 more)

### Community 83 - "info"
Cohesion: 0.29
Nodes (6): info, name, seq, type, request, auth

### Community 84 - "info"
Cohesion: 0.29
Nodes (6): info, name, seq, type, request, auth

### Community 85 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, lint, preview

### Community 88 - "variables"
Cohesion: 0.33
Nodes (5): name, variables, description, name, value

### Community 90 - "husky-setup.md"
Cohesion: 0.50
Nodes (3): How to use this guide, Installing Husky in a Project: .NET and npm, Where to run the commands (read this once)

### Community 92 - "lint-staged"
Cohesion: 0.67
Nodes (3): lint-staged, *.{json,md,css,scss,html}, *.{ts,tsx}

### Community 93 - "overrides"
Cohesion: 0.67
Nodes (3): overrides, minimatch, undici

### Community 99 - "ActivityDetailsChat.tsx"
Cohesion: 0.47
Nodes (5): ActivityDetailsChat(), CommentItem, getInitialComments(), normalizeComment(), Props

## Ambiguous Edges - Review These
- `Bruno: Events - Create - 200 (POST /events)` → `Bruno: Events - Get - 404 (GET /events/non-existing-eventId)`  [AMBIGUOUS]
  tests/EventsHub.IntegrationTests/Events/Events - Create - 200.yml · relation: semantically_similar_to

## Knowledge Gaps
- **125 isolated node(s):** `Events`, `Arrange-Act-Assert (AAA)`, `Black-box / White-box / Gray-box Testing`, `CI/CD Test Integration`, `Code Coverage` (+120 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 663 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Event` connect `Event` to `EventsHub.Persistence`, `ADDED Requirements`, `Handler`, `Requirements`, `Task`, `MappingProfiles`, `CreateEventTests.Handle_WhenIdAlreadyExists_ThrowsDbUpdateException`, `Design`, `Profile`, `Handler`, `Decisions`, `Handler`, `MappingProfilesTests.DocumentedExample_MapsLocationFromCityAndVenue`, `InitialCreate`, `Revisión técnica del segundo parcial`, `Clean Architecture Fundamentals`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `Event` (e.g. with `Steps` and `Evidencia del trabajo que ya estaba en la rama`) actually correct?**
  _`Event` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Events`, `Arrange-Act-Assert (AAA)`, `Black-box / White-box / Gray-box Testing` to the rest of the system?**
  _125 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `EventsHub.Persistence` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Why does `AppDbContext` connect `AppDbContext` to `EventsHub.Persistence`, `Handler`, `Handler`, `Task`, `CreateEventTests.Handle_WhenIdAlreadyExists_ThrowsDbUpdateException`, `Handler`, `Handler`, `Guía de implementación con contenedores (Docker + PostgreSQL + Testcontainers)`, `Revisión técnica del segundo parcial`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `AppDbContext` (e.g. with `2. Parte A — Cambiar de SQLite a PostgreSQL` and `8. Checklist de entrega`) actually correct?**
  _`AppDbContext` has 7 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Bruno: Events - Create - 200 (POST /events)` and `Bruno: Events - Get - 404 (GET /events/non-existing-eventId)`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._