/*
# Create contact_submissions table

1. Purpose
- Stores enquiries submitted through the "Discuss a Project" contact form on
  the En Choate Technologies corporate website, so no message is lost even if
  email delivery is not configured yet.

2. New Tables
- `contact_submissions`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - sender's full name
  - `organization` (text, nullable) - business or organisation name
  - `email` (text, not null) - reply-to email address
  - `phone` (text, nullable) - optional telephone number
  - `service_interest` (text, nullable) - service the enquiry relates to
  - `message` (text, not null) - project description
  - `created_at` (timestamptz, default now())

3. Security
- Enable Row Level Security on `contact_submissions`.
- No sign-in system exists on this site, so all traffic runs as the `anon`
  role. Grant INSERT-only access to `anon` and `authenticated` on the columns
  the form uses. No SELECT, UPDATE or DELETE is granted: visitors can submit
  enquiries but can never read other people's submissions.
- A single INSERT policy (`TO anon, authenticated`) enforces this.

4. Important Notes
- Submissions are intended to be read by staff through the Supabase dashboard
  or a future back-office, not through the public site.
- No service_role grants are needed yet since no edge function reads this
  table; add them when a notification edge function is introduced.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  organization text,
  email text NOT NULL,
  phone text,
  service_interest text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, organization, email, phone, service_interest, message)
  ON contact_submissions TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit contact enquiries" ON contact_submissions;

CREATE POLICY "Public can submit contact enquiries"
ON contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (true);
