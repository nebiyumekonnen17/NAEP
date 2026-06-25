# NAEP Runtime Specification

Version: 1.0.0-alpha.1

Status: Draft

---

# Purpose

The Runtime provides a unified interface between NAEP and AI providers.

Providers are interchangeable.

The Runtime isolates provider-specific implementations from the rest of the platform.

---

# Responsibilities

The Runtime manages:

- AI Providers
- Authentication
- Configuration
- Model Selection
- Provider Profiles
- Session Management

---

# Supported Providers

Current

- Ollama
- OpenAI (Codex)

Future

- Claude
- Gemini
- LM Studio
- OpenRouter
- Custom OpenAI-compatible APIs

---

# Runtime Architecture

User

↓

NAEP CLI

↓

Runtime

↓

Provider Adapter

↓

AI Model

---

# Provider Profiles

Runtime profiles define:

- Provider
- Model
- Endpoint
- Authentication
- Capabilities
- Context Limits

Examples:

- local-ollama
- openai
- hybrid

---

# Engineering Rule

The rest of NAEP must never directly depend on an AI provider.

All provider communication passes through the Runtime.

---

# Future Capabilities

- Multi-provider routing
- Automatic failover
- Cost optimization
- Local/cloud hybrid execution
- Parallel model execution
