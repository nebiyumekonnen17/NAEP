# NAEP Architecture Overview

NAEP is an AI-first engineering platform for building commercial-grade software with reusable engineering knowledge.

The central idea is:

> The AI model is replaceable. The engineering knowledge is the asset.

## Repository Layers

### Packages

packages/ contains executable and publishable platform packages.

Current package:

- packages/naep-cli

Future packages may include:

- packages/kernel
- packages/runtime
- packages/knowledge-engine
- packages/project-engine

### CLI

The CLI is the primary developer interface for diagnostics, initialization, project generation, runtime configuration, knowledge management, and benchmarking.

Current command:

- naep doctor

### Kernel

kernel/ defines the core rules, contracts, APIs, identity, lifecycle, workflow, inheritance model, and versioning principles of NAEP.

### Runtime

runtime/ defines how NAEP connects to local and cloud AI systems.

Runtime goals:

- Local-first
- Provider-agnostic
- Model-replaceable
- Cloud-ready

### Knowledge

knowledge/ stores reusable engineering knowledge, including skills, lessons, patterns, recipes, references, components, architecture, and graph-oriented knowledge structures.

### Templates

templates/ contains reusable project and platform templates.

### Standards

standards/ defines engineering standards for architecture, security, coding, testing, documentation, release, UI, React, TypeScript, AWS, and Git.

### Playbooks

playbooks/ contains repeatable engineering procedures.

### Tools

tools/ contains early platform tools and generators that may later become CLI commands or standalone packages.

### Config

config/ contains shared configuration for development tools and platform integrations.

### Docs

docs/ contains architecture documentation, platform documentation, handbook material, roadmap information, tutorials, version notes, and open-source guidance.

### Governance

governance/ defines how NAEP evolves through ADRs, RFCs, policies, principles, quality gates, release policy, and architecture review.

### Memory

memory/ is local runtime state and is intentionally ignored by Git.

Versioned reusable knowledge belongs in knowledge/, templates/, docs/, or standards/.

### Projects

projects/ contains independent product repositories such as DegisSnap or Aroma Abyssinia.

It is intentionally ignored by the NAEP repository.

## Long-Term Architecture

NAEP is expected to evolve through four major phases:

1. Foundation
2. Knowledge Engine
3. Multi-Agent Engineering
4. Self-Improving Platform

## Design Principles

- Specification before implementation
- Documentation is part of the product
- Provider-agnostic design
- Local-first, cloud-ready
- Enterprise-grade architecture
- Small incremental implementation
- Reusable engineering knowledge over model-specific behavior
