# Workvero File Index

## Top-Level Configuration
- `.env.local` / `.env.example`: Environment variables (Supabase URL, Provider Webhook Secret, etc.)
- `package.json` / `package-lock.json`: Dependencies.
- `middleware.ts`: Next.js middleware (auth protection via `@supabase/ssr`).
- `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `tsconfig.json`: Build tools configuration.
- `vercel.json`: Vercel deployment configuration.
- `supabase/`: Contains local Supabase configuration, schema definitions, and migrations (e.g. `ALL_MIGRATIONS.sql`).

## `app/` Directory (Next.js App Router)
- **`app/api/`**: Backend API endpoints.
  - `cron/jobs/route.ts`: Cron jobs.
  - `cron/sequences/route.ts`: Sequence processing logic.
  - `v1/broadcasts/`: APIs for sending and managing broadcasts.
  - `v1/channels/`: Channel connection and syncing (Provider).
  - `v1/contacts/`: Contact management API.
  - `v1/flows/`: Workflow management APIs.
  - `v1/messages/`: Message sending APIs.
  - `v1/whatsapp/config/`: Configuration for Native Meta WhatsApp.
  - `v1/whatsapp/templates/`: WhatsApp template management.
  - **`webhooks/unified/route.ts`**: Webhook handler for inbound provider events.
  - **`webhooks/meta/route.ts`**: Webhook handler for inbound Native Meta WhatsApp events.
- **`app/(auth)/`**: Login and Registration routes.
- **`app/(dashboard)/`**: Protected application routes (Contacts, Inbox, Flows, Settings, Broadcasts).

## `lib/` Directory (Core Business Logic)
- **`lib/platforms.ts`**: Platform definitions separating platforms (Instagram, Facebook, X, etc.) from `meta_whatsapp`.
- **`lib/inbox-sync.ts`**: Contact upserting logic.
- **`lib/comment-processor.ts`**: Processes incoming social media comments.
- **`lib/sequence-processor.ts`**: Logic for executing scheduled message sequences.
- **`lib/flow-engine/`**: The visual workflow builder backend.
  - `engine.ts`: Core execution loop (`executeFlow`).
  - `trigger-matcher.ts`: Determines if an incoming message starts a flow (`matchTrigger`).
  - `nodes/`: Implementation for different nodes (AI Response, conditions, etc.).
- **`lib/whatsapp/`**: Native WhatsApp integration logic.
  - `meta-api.ts`: API wrapper for Meta Cloud API.
  - `encryption.ts`: Access token and Verify token encryption.
  - `webhook-signature.ts`: Webhook verification for Meta.


- Not actively built into the Workvero Next.js app; Workvero relies on the npm installed version.
