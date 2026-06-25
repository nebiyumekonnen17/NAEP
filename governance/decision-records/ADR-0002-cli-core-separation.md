# ADR-0002: Separate CLI Interface from Core Platform Logic

## Status

Accepted

## Context

NAEP is evolving from a command-line tool into a reusable AI Engineering Platform.

The CLI is currently the first interface to the platform, but it should not become the place where all business logic, workspace logic, validation logic, runtime logic, and knowledge logic live.

If the CLI owns too much platform logic, future interfaces would need to duplicate that logic.

Future NAEP interfaces may include:

1. Command-line interface.
2. Desktop application.
3. Web dashboard.
4. IDE extension.
5. REST API.
6. Multi-agent orchestration service.

To support this future, NAEP needs a reusable core package.

## Decision

NAEP will separate command-line interface logic from core platform logic.

The platform will introduce:

1. @naep/cli
2. @naep/core

@naep/cli is responsible for:

1. Parsing command-line arguments.
2. Defining commands.
3. Displaying user-facing output.
4. Calling core services.
5. Translating errors into readable CLI messages.

@naep/core is responsible for:

1. Workspace domain models.
2. Workspace initialization.
3. Configuration management.
4. Validation logic.
5. Runtime abstraction.
6. Knowledge APIs.
7. Project bootstrap logic.
8. Shared utilities used by other NAEP interfaces.

## Consequences

This creates a cleaner architecture.

Benefits:

1. CLI commands remain thin.
2. Business logic becomes reusable.
3. Future interfaces can reuse the same core package.
4. Testing becomes easier.
5. Platform behavior becomes more consistent.
6. The project can grow into a multi-interface platform without rewriting core logic.

Tradeoffs:

1. More packages to maintain.
2. Slightly more upfront structure.
3. More care required around package boundaries.

## Package Direction

The monorepo will evolve toward:

1. packages/naep-cli
2. packages/naep-core

Later packages may include:

1. packages/kernel
2. packages/runtime
3. packages/knowledge-engine
4. packages/project-engine

## Rule

No command should contain core business logic.

Commands orchestrate services.

Core services implement platform behavior.
