/*
  # Create Notes Table

  ## Overview
  Creates a table to store note cards with content and timestamps.

  ## New Tables
  1. `notes`
    - `id` (uuid, primary key) - Unique identifier for each note
    - `content` (text) - The note content
    - `created_at` (timestamptz) - Timestamp when the note was created
    - `updated_at` (timestamptz) - Timestamp when the note was last updated

  ## Security
  - Enable Row Level Security (RLS) on `notes` table
  - Add policy to allow anyone to view all notes (public read)
  - Add policy to allow anyone to insert notes (public create)
  - Add policy to allow anyone to update notes (public update)
  - Add policy to allow anyone to delete notes (public delete)

  ## Notes
  - Since this is browser storage replacement, we're making it publicly accessible
  - Notes are ordered by creation date (newest first)
*/

CREATE TABLE IF NOT EXISTS notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view notes"
  ON notes FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert notes"
  ON notes FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update notes"
  ON notes FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete notes"
  ON notes FOR DELETE
  USING (true);

CREATE INDEX IF NOT EXISTS notes_created_at_idx ON notes(created_at DESC);