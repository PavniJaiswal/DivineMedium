-- 001_acupuncture_remedies.sql
-- Create table to store acupuncture (acupressure) remedies
CREATE TABLE IF NOT EXISTS acupuncture_remedies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue TEXT NOT NULL,
  remedy TEXT NOT NULL,
  description TEXT
);

-- Example seed data (you can extend later)
INSERT INTO acupuncture_remedies (issue, remedy, description) VALUES
  ('Headache', 'Use LI4 (Hegu) point', 'Apply gentle pressure for 2 minutes on the web between thumb and index finger.'),
  ('Insomnia', 'Anmian point', 'Press the point behind the ear for 1–2 minutes before sleep.'),
  ('Stress', 'Yuji (LI10) point', 'Massage each arm for 30 seconds.'),
  ('Back Pain', 'B23 (Shenshu) point', 'Apply warm compress after stimulating the point.');
