-- Quote-request submissions from the catering site's quote form.
-- Every submission is stored here BEFORE the notification email is attempted,
-- so a lead is never lost. email_status tracks delivery; the scheduled job in
-- src/server.ts retries any 'pending'/'failed' rows.
CREATE TABLE IF NOT EXISTS quote_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  event_date TEXT NOT NULL,
  guest_count INTEGER NOT NULL,
  package_name TEXT NOT NULL,
  selections TEXT NOT NULL DEFAULT '[]',
  details TEXT NOT NULL DEFAULT '',
  prefer_phone INTEGER NOT NULL DEFAULT 0,
  email_status TEXT NOT NULL DEFAULT 'pending', -- pending | sent | failed
  email_attempts INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_quote_requests_email_status ON quote_requests (email_status);
