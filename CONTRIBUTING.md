# Contributing to NAEP

Welcome to the Nebiyu AI Engineering Platform (NAEP).

NAEP is an AI-first engineering platform designed to build commercial-grade software using reusable engineering knowledge rather than provider-specific AI models.

---

# Engineering Philosophy

Our core philosophy is:

> The AI model is replaceable.
> The engineering knowledge is the asset.

Every contribution should improve the platform itself.

---

# Engineering Principles

- Specification before implementation.
- Documentation is part of the product.
- Enterprise-grade quality.
- Small, reviewable changes.
- Provider-agnostic architecture.
- Local-first, cloud-ready.
- Reusable engineering knowledge.

---

# Development Workflow

Every feature follows this order:

1. Architecture
2. Specification
3. Documentation
4. Implementation
5. Validation
6. Review
7. Commit

---

# Commit Convention

We use Conventional Commits.

Examples:

```text
feat: add runtime profile manager
fix: resolve doctor workspace validation
docs: improve kernel specification
refactor: simplify configuration loader
```

---

# Validation

Before committing:

```bash
npm run build
npm run doctor
```

All commands must pass successfully.

---

# Coding Standards

- TypeScript Strict Mode
- ESLint
- Prettier
- Enterprise-grade architecture
- Small reusable modules
- Clear naming
- Documentation for public APIs

---

# Pull Requests

Every pull request should include:

- Purpose
- Design rationale
- Testing performed
- Documentation updates

---

# Thank You

Thank you for helping build the future of AI engineering.