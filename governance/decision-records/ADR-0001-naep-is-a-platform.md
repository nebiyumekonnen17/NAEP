# ADR-0001 — NAEP Is a Platform, Not a Project

**Status:** Accepted

**Date:** 2026-06-24

---

# Context

NAEP was originally created as a local AI development environment.

As its scope expanded, it became clear that the workspace itself should become a reusable engineering platform rather than another software project.

This decision establishes the long-term architecture of NAEP.

---

# Decision

NAEP is an engineering platform.

Projects consume NAEP.

Projects do not define NAEP.

NAEP owns:

- Knowledge
- Standards
- Playbooks
- Templates
- Runtime integrations
- Automation
- Governance
- Documentation

Projects inherit these capabilities.

---

# Consequences

## Positive

- Every project starts with the same engineering foundation.
- Engineering knowledge is reusable.
- AI providers can be replaced without redesigning the platform.
- Documentation becomes consistent.
- Standards become centralized.
- Future contributors understand the architecture.

## Trade-offs

- The platform requires stronger governance.
- Documentation becomes a first-class deliverable.
- New capabilities should be introduced through ADRs or RFCs.

---

# Alternatives Considered

## Treat NAEP as a normal software project

Rejected.

This approach would tightly couple engineering knowledge to individual projects and reduce long-term reusability.

---

# Decision Drivers

- Long-term maintainability
- Provider independence
- Enterprise engineering practices
- Knowledge reuse
- Open-source readiness

---

# References

- CHARTER.md
- NAEP.md
- VISION.md
- MANIFESTO.md
