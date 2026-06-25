# @naep/core

Core platform logic for the Nebiyu AI Engineering Platform.

This package owns reusable NAEP behavior that should not live directly inside the CLI.

## Responsibilities

1. Workspace models.
2. Workspace initialization.
3. Configuration management.
4. Validation.
5. Runtime abstractions.
6. Knowledge APIs.
7. Project bootstrap logic.

## Relationship to @naep/cli

`@naep/cli` should call `@naep/core`.

The CLI should not contain core platform business logic.
