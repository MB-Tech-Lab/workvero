# Future Development Context

This document provides guardrails, constraints, and critical context for any future development on the Workvero codebase. It serves as a strict guideline for AI agents and engineers interacting with this project.

## 1. Architectural Guardrails

### A. The Platform Duality (CRITICAL)
Workvero supports two fundamentally different integration paradigms that **must remain distinct**:
1. **Native Meta WhatsApp**: Integrated directly via the Meta Cloud API. Code for this resides in `lib/whatsapp/`.
2. **Provider-Backed Channels**: All other social channels (Instagram, Facebook, X, etc.) are integrated via the Workvero Engine.

**Rule:** Never merge, overlap, or confuse the webhooks, credentials, or API dispatch logic for these two layers. They must remain strictly isolated.
- Inbound webhooks are distinct (`api/webhooks/meta` vs `api/webhooks/late`).
- API dispatch routes traffic through the Workvero Engine.

### B. Database Operations
- **Supabase Only:** The project exclusively uses `@supabase/ssr` and standard Supabase Database queries.
- **NO Prisma:** Prisma ORM is strictly forbidden in this project. All database queries must use the native Supabase JavaScript client (`createServiceClient`, `createClient`).
- **RLS & Server Actions:** Always respect Row Level Security (RLS) when querying data for users. Use `createServiceClient` (Service Role Key) **only** in background tasks (cron, webhooks, flows) where the user context is absent.



## 3. Automation Engine Rules
- The flow engine (`lib/flow-engine/engine.ts`) is the central brain for automated messaging.
- Before adding new features to the Flow Engine (e.g., new Node types), ensure they are compatible with the provider dispatch logic.
- Avoid modifying the core idempotency boundary in the webhooks, as the system relies on it to prevent duplicate execution of flows.

## 4. Environment Execution
- When running standalone Node.js scripts for debugging or testing within this codebase, use `node --env-file=.env.local script.js` rather than `dotenv`, as past attempts using the `dotenv` package failed in this specific environment.

## 5. Development Principles
- **Do not rewrite functioning systems.** Unless specifically tasked with a refactor, preserve the existing architectural boundaries (e.g., contact syncing, trigger matching, sequence processing).
- **Verify against the schema.** When writing database interactions, verify the schema (`supabase/migrations/ALL_MIGRATIONS.sql`) before assuming table structures.
