# Overview

## Problem Being Solved
Participants in the GDGoC workshop need a clean, demonstrable example of an AI chat application that separates the User Interface from the API and the AI Providers. The goal is to show how to build an extensible architecture where "placeholder" (mock) services can be swapped for real AI providers (OpenAI, Gemini, DeepSeek) without rewriting the frontend.

## Primary User
- **Target Audience:** GDGoC workshop participants (Beginner to Intermediate developers).
- **Goal:** Learn architectural patterns for Next.js AI applications.

## Core Value
- **Clean Architecture:** strict separation of UI ↔ API ↔ Provider.
- **Extensibility:** "Provider Router" pattern allows easy addition of new AI models.
- **Demo-Readiness:** Includes a robust "Mock" provider that ensures the app works immediately after cloning, even without API keys.

## Scope
### In Scope
- Chat Interface (bubbles, input, scrolling)
- Server-side API Route (`/api/chat`)
- Provider Router (Mock, OpenAI, Gemini, DeepSeek)
- Configurable System Prompt
- Fallback mechanisms (Real provider → Mock)

### Out of Scope
- **Authentication:** No login/signup required.
- **Persistence:** Chat history is ephemeral (in-memory/client-state only).
- **Streaming:** Responses are full HTTP request/response cycles (simpler for teaching).
- **Payment Processing:** Not needed.
- **Multi-tenancy:** Single user session only.
