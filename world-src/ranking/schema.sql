-- A finished run. It waits here for a nickname and is removed after a day.
CREATE TABLE IF NOT EXISTS run (
  id     TEXT PRIMARY KEY,               -- from the start ticket, so a ticket finishes only once
  steps  INTEGER NOT NULL,               -- hundredths of a second
  path   TEXT NOT NULL,                  -- places every 0.2 s, centimetres
  device TEXT NOT NULL,
  week   TEXT NOT NULL,                  -- the Monday it belongs to
  at     INTEGER NOT NULL,               -- milliseconds
  named  INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS run_at ON run (at);

-- The boards: 'all' and one per week. One line per person and board, their best run.
CREATE TABLE IF NOT EXISTS entry (
  board  TEXT NOT NULL,
  player TEXT NOT NULL,                  -- SHA-256 of a random number kept in the visitor's browser
  name   TEXT NOT NULL,
  steps  INTEGER NOT NULL,
  path   TEXT NOT NULL,
  device TEXT NOT NULL,
  at     INTEGER NOT NULL,
  kind   TEXT NOT NULL DEFAULT 'guest',  -- guest | maker (shown apart, not ranked) | hidden
  PRIMARY KEY (board, player)
);
CREATE INDEX IF NOT EXISTS entry_rank ON entry (board, kind, steps, at);
CREATE INDEX IF NOT EXISTS entry_player ON entry (player);

-- How many runs a day, without saying who.
CREATE TABLE IF NOT EXISTS tally (
  day   TEXT PRIMARY KEY,                -- in Korea
  runs  INTEGER NOT NULL DEFAULT 0,
  again INTEGER NOT NULL DEFAULT 0,      -- not the first run in that browser
  dared INTEGER NOT NULL DEFAULT 0,      -- came from a dare link
  named INTEGER NOT NULL DEFAULT 0
);
