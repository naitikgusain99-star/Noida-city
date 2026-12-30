# Project memory

## Product intent & audience

- Project is currently empty (starter welcome page); no app or database exists yet.
- User asked to create a database before defining the app; awaiting answers on app purpose, users/auth needs, and data types.

## Brand personality & voice

- No brand identity defined yet.

## Visual design & UX direction

- No design direction established.

## Decisions, constraints & rationale

- Database creation happens in build mode, not planning mode; Bolt's built-in database is set up automatically during the build.
- Alternative: user may connect their own Supabase account via the database icon → Advanced tab (requires a paid Bolt plan).
- Database design will include per-user data isolation via security rules; authentication planned if the app needs accounts.

## Open questions & assumptions

- What the app does (domain/purpose) — unresolved.
- Who the users are and whether sign-in/accounts are needed — unresolved.
- What data types the app stores (notes, images, orders, etc.) — unresolved.
- Assumption: Bolt built-in database vs. user-supplied Supabase is still to be chosen.