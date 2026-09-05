# Workvero Architecture Map

## High-Level System Architecture

Workvero is a multi-tenant, omni-channel customer communications platform built with Next.js (App Router), Supabase (Postgres Database, Auth, Storage, Edge Functions), and React Flow.

```mermaid
graph TD
    Client[Web Client - Next.js React] -->|HTTPS| NextJS[Next.js App Server]
    NextJS -->|PostgREST| Supabase[(Supabase Database)]
    NextJS -->|Provider API| Providers[Social Platforms]
    NextJS -->|Meta API| WhatsApp[Native Meta WhatsApp API]

    Providers -->|Webhook| NextJS
    WhatsApp -->|Webhook| NextJS
```

## Core Components

### 1. Frontend & Routing (Next.js)
- **Framework:** Next.js App Router (`app/`).
- **Styling & UI:** Tailwind CSS, custom components likely based on Radix UI or shadcn/ui (in `components/`).
- **State Management:** React state, server components, and React Flow for visual workflow editing.

### 2. Backend API
- **Cron Jobs:** `app/api/cron/` manages timed sequence processing and job orchestration.
- **REST APIs:** `app/api/v1/` exposes REST endpoints for the frontend and external consumption (channels, flows, contacts, broadcasts).
- **Webhooks:** `app/api/webhooks/` receives inbound events from external communication platforms.

### 3. Database & Authentication (Supabase)
- **Auth:** Supabase Auth is integrated via `@supabase/ssr` with Next.js middleware protecting application routes.
- **Database Schema:** Postgres schema defined in `supabase/migrations/ALL_MIGRATIONS.sql`. Key tables include:
  - `workspaces`, `workspace_members`: Multi-tenancy.
  - `channels`: Connected social media and WhatsApp accounts.
  - `contacts`: Customer records.
  - `conversations`, `messages`, `message_reactions`: Omni-channel inbox data models.
  - `flows`, `flow_versions`, `triggers`: Automation workflows.
  - `sequences`, `sequence_enrollments`: Scheduled messaging drips.
  - `broadcasts`, `broadcast_recipients`: Mass messaging.

### 4. Omni-Channel Orchestration
Workvero manages two distinct communication layers:
- **Native WhatsApp Integration:**
  - Directly interfaces with the Meta WhatsApp Cloud API (`lib/whatsapp/meta-api.ts`).
  - Receives webhooks at `api/webhooks/meta/route.ts`.
  - Locally stores and replicates messages into the Supabase `messages` table for persistence.
- **Provider Integration:**
  - Interfaces with provider APIs for routing traffic across Instagram, Facebook, WhatsApp, Telegram, etc.
  - Message state is primarily delegated to providers as the source of truth, though conversations and unread counts are updated locally.

### 5. Automation Engine
- **Visual Builder:** Built with React Flow.
- **Flow Engine:** `lib/flow-engine/engine.ts` executes flows asynchronously upon matching triggers (`matchTrigger`). Supported nodes include AI auto-replies, conditional logic, and direct message dispatches.
- **AI Integration:** Uses AI nodes (e.g., `ai-response.ts`) inside the Flow Engine to automatically reply to inbound conversations based on workspace context.
