/*
# Create governance checklist table (single-tenant, shared state)

1. Plain-English summary
   - The portfolio app's Go / No-Go Checklist currently saves its ticked items
     only in each visitor's browser. This change moves that state into the
     Supabase database so everyone viewing the app shares one list.
   - A single row holds one reviewer's ticked gate IDs as a JSON object, plus
     who last updated it and when. The app reads and updates this single row.

2. New Tables
   - `governance_checklist`
     - `id` (integer, primary key) — always 1; singleton row pattern.
     - `checked` (jsonb, not null, default '{}') — map of checklist item ID
       to boolean (true = ticked).
     - `updated_by` (text, nullable) — display name of the last reviewer to
       save progress.
     - `updated_at` (timestamptz, default now()) — last save time.

3. Modified Tables
   - None. This is a new table; no existing tables are changed.

4. Security
   - Row Level Security is ENABLED on `governance_checklist`.
   - The app has no sign-in screen, so policies target both `anon` and
     `authenticated` roles. The data is intentionally shared across all
     visitors of this single-tenant portfolio, so SELECT / INSERT / UPDATE
     policies use `USING (true)` / `WITH CHECK (true)`; DELETE is intentionally
     not granted (state is reset via UPDATE, not row deletion).
   - Grants: `SELECT, INSERT, UPDATE` on the table to `anon, authenticated`
     (the exact verbs the app uses). No DELETE grant, no sequence grants
     needed (integer primary key with a fixed value, no auto-increment).

5. Important notes
   - The row is seeded with `id = 1` and an empty checklist so the app can
     always upsert against it.
   - Safe to re-run: uses `IF NOT EXISTS` / `DROP POLICY IF EXISTS` throughout.
*/

CREATE TABLE IF NOT EXISTS governance_checklist (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  checked jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_by text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO governance_checklist (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

ALTER TABLE governance_checklist ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON governance_checklist TO anon, authenticated;

DROP POLICY IF EXISTS "checklist_shared_select" ON governance_checklist;
CREATE POLICY "checklist_shared_select"
ON governance_checklist FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "checklist_shared_insert" ON governance_checklist;
CREATE POLICY "checklist_shared_insert"
ON governance_checklist FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "checklist_shared_update" ON governance_checklist;
CREATE POLICY "checklist_shared_update"
ON governance_checklist FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);
