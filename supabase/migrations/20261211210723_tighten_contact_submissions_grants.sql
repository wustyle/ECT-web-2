/*
# Tighten contact_submissions grants

1. Purpose
- The production-readiness audit found that anon and authenticated held
  SELECT, UPDATE and DELETE privileges on `contact_submissions`. Row Level
  Security already blocks reads and writes without a matching policy, but
  least privilege requires removing grants the application never uses.

2. Security Changes
- Revoke SELECT, UPDATE and DELETE from anon and authenticated on
  `contact_submissions`, keeping INSERT on the form's columns only.
- No policies are changed; the insert-only policy remains in force.
*/

REVOKE SELECT, UPDATE, DELETE ON contact_submissions FROM anon, authenticated;
