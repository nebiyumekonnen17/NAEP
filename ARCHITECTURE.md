# NAEP Architecture

The Nebiyu AI Engineering Platform (NAEP) is an AI-first engineering platform designed to build commercial-grade software using reusable engineering knowledge.

Its core philosophy is:

> The AI model is replaceable.
> The engineering knowledge is the asset.

## Architecture Layers

NAEP is organized into distinct architectural layers:

- Developers
- NAEP CLI
- Runtime Engine
- Knowledge Engine
- Kernel
- Generated Projects

## Major Components

### CLI

Located in:

- packages/naep-cli

Responsibilities:

- Workspace diagnostics
- Project initialization
- Runtime management
- Knowledge access
- Project generation

Current command:

- naep doctor

### Kernel

Located in:

- kernel/

Defines platform contracts, identity, lifecycle, versioning, workflows, and APIs.

### Runtime

Located in:

- runtime/

Responsibilities:

- Local AI
- Cloud AI
- Provider abstraction
- Runtime profiles

Supported providers include:

- Ollama
- OpenAI
- Claude
- Gemini

### Knowledge

Located in:

- knowledge/

Stores reusable engineering knowledge:

- Skills
- Patterns
- Lessons
- Recipes
- References
- Components
- Graph knowledge

### Governance

Located in:

- governance/

Defines how the platform evolves through ADRs, RFCs, principles, policies, quality gates, and release policy.

### Standards

Located in:

- standards/

Defines engineering standards used across generated projects.

### Templates

Located in:

- templates/

Contains reusable project templates.

### Tools

Located in:

- tools/

Contains engineering utilities for architecture review, project auditing, documentation generation, prompt generation, skill generation, and project bootstrapping.

## Design Principles

- Specification before implementation
- Documentation is part of the product
- Provider-agnostic architecture
- Local-first, cloud-ready
- Enterprise-grade engineering
- Small, composable packages
- Reusable engineering knowledge
- Continuous improvement

## Evolution Roadmap

### v1

Foundation

### v2

Knowledge Engine

### v3

Multi-Agent Engineering

### v4

Self-Improving Platform

## Related Documents

- README.md
- VISION.md
- CHARTER.md
- MANIFESTO.md
- docs/architecture/
- governance/
