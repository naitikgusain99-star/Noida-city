/*
# Create notes table (single-tenant, no auth)

1. Plain-English summary
   This migration creates the first table in the app's database: `notes`.
   It stores short text notes with a title, an optional longer body, and
   the time each note was created. The app currently has no sign-in, so
   notes are shared: anyone using the app can read, add, edit, and
   remove notes.

2. New Tables
   - `notes`
     - `id` (uuid, primary key, auto-generated)
     - `title` (text, required)
     - `body` (text, optional, defaults to empty string)
     - `created_at` (timestamp, defaults to now)
     - `updated_at` (timestamp, defaults to now, refreshed on edit)

3. Security
   - Row Level Security is ENABLED on `notes` (locked down by default).
   - Grants SELECT, INSERT, UPDATE, DELETE to `anon` and `authenticated`
     roles so the app (which talks to the database with the anon key)
     can read and write notes.
   - Four separate policies allow full CRUD for `anon` and `authenticated`
     because the data is intentionally shared/public in this single-tenant
     app (no sign-in).

4. Other changes
   - Adds a `set_updated_at` trigger function so `updated_at` is
     maintained automatically by the database. The function is not
     callable through the public API (EXECUTE revoked from PUBLIC/anon).

5. Notes
   - Safe to re-run: uses IF NOT EXISTS and DROP POLICY IF EXISTS.
   - Works on an empty database rebuild.
*/

CREATE TABLE IF NOT EXISTS notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS notes_created_at_idx ON notes (created_at DESC);

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS notes_set_updated_at ON notes;
CREATE TRIGGER notes_set_updated_at
BEFORE UPDATE ON notes
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

REVOKE EXECUTE ON FUNCTION set_updated_at() FROM PUBLIC, anon;

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON notes TO anon, authenticated;

DROP POLICY IF EXISTS "select_notes" ON notes;
CREATE POLICY "select_notes" ON notes
FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "insert_notes" ON notes;
CREATE POLICY "insert_notes" ON notes
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "update_notes" ON notes;
CREATE POLICY "update_notes" ON notes
FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "delete_notes" ON notes;
CREATE POLICY "delete_notes" ON notes
FOR DELETE
TO anon, authenticated
USING (true);
