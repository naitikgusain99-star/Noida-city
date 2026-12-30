# Project memory

## Product intent & audience

- App purpose/audience still undefined; built a minimal Notes app as a stand-in/starter to prove the storage layer works end-to-end.
- User was asked to describe the real app (store, bookings, journal, etc.) so the database and pages can be reshaped around it.

## Brand personality & voice

- No brand identity defined yet.

## Visual design & UX direction

- Notes starter UI: form (title + optional text) with "Add note" button, list of notes with delete per item.
- Error states handled visibly: failed save, failed load with retry button, and empty-list state.
- No design system, colors, or typography established yet.

## Decisions, constraints & rationale

- Database was created in build mode and is now connected (Bolt built-in database; user-supplied Supabase not chosen).
- Stack: Vite + React; build passes; data persists across reloads.
- Data model: `notes` table (title, optional text, created/updated timestamps); migration applied and verified working.
- Single-tenant for now: no sign-in yet since no per-user requirement confirmed; full row-level security and grants enabled.
- Notes are explicitly a placeholder — schema expected to change once the app's real domain is known.

## Open questions & assumptions

- What the app actually does (domain/purpose) — unresolved.
- Whether per-user private data is needed → would add authentication; unresolved.
- Which data types the app stores beyond notes — unresolved.
- Whether to keep the Notes app or replace it once real requirements arrive.