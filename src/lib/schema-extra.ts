// Tables added with the December 2026 features: quiz maker, live games, video lessons,
// the live classroom, bookings, speaking practice, written ACCA mocks, family plans and
// phone alerts. Kept apart from db.ts so each feature's data is easy to find.

export const EXTRA_SCHEMA = `
-- Small settings the owner changes in the app (payment details, keys made on first use).
CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------- Maker ----------
-- A draft quiz, card set or worksheet waiting for the tutor to check it.
CREATE TABLE IF NOT EXISTS maker_drafts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  kind TEXT NOT NULL CHECK (kind IN ('quiz','cards','worksheet')),
  title TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT '', -- shown to the tutor: what it was made from
  body TEXT NOT NULL DEFAULT '{}', -- JSON, see content/maker.ts
  flags TEXT NOT NULL DEFAULT '[]', -- JSON: cited names that are not in the course library
  status TEXT NOT NULL DEFAULT 'making' CHECK (status IN ('making','ready','failed','saved')),
  error TEXT,
  created_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS worksheets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  classroom_id INTEGER REFERENCES classrooms(id) ON DELETE SET NULL,
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  show_answers INTEGER NOT NULL DEFAULT 0, -- the tutor chose to let learners see the answers
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------- Live games ----------
CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  classroom_id INTEGER REFERENCES classrooms(id) ON DELETE SET NULL,
  quiz_id INTEGER REFERENCES quizzes(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  questions TEXT NOT NULL, -- JSON copy, so editing the quiz never changes a game being played
  host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  seconds INTEGER NOT NULL DEFAULT 20,
  status TEXT NOT NULL DEFAULT 'lobby' CHECK (status IN ('lobby','question','reveal','done')),
  q_index INTEGER NOT NULL DEFAULT -1,
  opens_at INTEGER, -- ms: when the answers may be given
  closes_at INTEGER,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  ended_at TEXT
);
CREATE INDEX IF NOT EXISTS games_code ON games (code, status);
CREATE TABLE IF NOT EXISTS game_players (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nickname TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  streak INTEGER NOT NULL DEFAULT 0,
  removed INTEGER NOT NULL DEFAULT 0,
  joined_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (game_id, user_id)
);
CREATE TABLE IF NOT EXISTS game_answers (
  game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  player_id INTEGER NOT NULL REFERENCES game_players(id) ON DELETE CASCADE,
  q_index INTEGER NOT NULL,
  choice INTEGER NOT NULL,
  correct INTEGER NOT NULL,
  points INTEGER NOT NULL,
  ms INTEGER NOT NULL,
  PRIMARY KEY (game_id, player_id, q_index)
);
-- The nickname a learner carries on their class league table. Real names never show there.
CREATE TABLE IF NOT EXISTS league_names (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  nickname TEXT NOT NULL
);

-- ---------- Video lessons ----------
-- A video belongs to a tutor's course, or (made by the owner) to a ready-made lesson:
-- lesson_key is "hs:<course>:<lesson>" or "acca:<paper>:<unit>".
CREATE TABLE IF NOT EXISTS videos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER REFERENCES courses(id),
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  lesson_key TEXT,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL CHECK (source IN ('youtube','vimeo','file')),
  ref TEXT NOT NULL, -- the video id, or the stored file
  mime TEXT,
  size_bytes INTEGER,
  duration INTEGER, -- seconds
  quiz_id INTEGER REFERENCES quizzes(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS videos_course ON videos (course_id, topic_id);
CREATE INDEX IF NOT EXISTS videos_lesson ON videos (lesson_key);
CREATE TABLE IF NOT EXISTS video_views (
  video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  position INTEGER NOT NULL DEFAULT 0,
  percent INTEGER NOT NULL DEFAULT 0,
  done_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (video_id, user_id)
);
-- Large files arrive in pieces, so a dropped connection never loses the whole upload.
CREATE TABLE IF NOT EXISTS uploads (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose TEXT NOT NULL,
  size INTEGER NOT NULL,
  received INTEGER NOT NULL DEFAULT 0,
  mime TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------- Live classroom ----------
-- key: "s<class session id>" or "b<booking id>".
CREATE TABLE IF NOT EXISTS live_rooms (
  key TEXT PRIMARY KEY,
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  learners_draw INTEGER NOT NULL DEFAULT 0,
  page INTEGER NOT NULL DEFAULT 0,
  open INTEGER NOT NULL DEFAULT 1,
  notes TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Everything that happens in a room, in order: board strokes, chat, polls, hands.
-- to_user is set for connection messages between two people; those are deleted after a while.
CREATE TABLE IF NOT EXISTS room_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room TEXT NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  data TEXT NOT NULL,
  to_user INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS room_events_room ON room_events (room, id);
CREATE TABLE IF NOT EXISTS room_people (
  room TEXT NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  peer TEXT NOT NULL, -- new on each visit, so a reload starts fresh calls
  seen_at INTEGER NOT NULL,
  hand INTEGER NOT NULL DEFAULT 0,
  in_call INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (room, user_id)
);

-- ---------- Bookings and tutor pay ----------
CREATE TABLE IF NOT EXISTS booking_settings (
  tutor_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  enabled INTEGER NOT NULL DEFAULT 0,
  slug TEXT UNIQUE,
  public_on INTEGER NOT NULL DEFAULT 0, -- a public page where new families ask for a trial
  headline TEXT NOT NULL DEFAULT '',
  minutes INTEGER NOT NULL DEFAULT 60,
  gap_minutes INTEGER NOT NULL DEFAULT 0,
  notice_hours INTEGER NOT NULL DEFAULT 12,
  cancel_hours INTEGER NOT NULL DEFAULT 24,
  weeks_ahead INTEGER NOT NULL DEFAULT 4,
  need_credit INTEGER NOT NULL DEFAULT 0 -- learners may book only with a lesson credit
);
CREATE TABLE IF NOT EXISTS availability (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tutor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  weekday INTEGER NOT NULL, -- 1 Monday to 7 Sunday
  start_min INTEGER NOT NULL,
  end_min INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS days_off (
  tutor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  PRIMARY KEY (tutor_id, day)
);
CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tutor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  booked_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  course_id INTEGER REFERENCES courses(id),
  kind TEXT NOT NULL DEFAULT 'lesson' CHECK (kind IN ('lesson','makeup','trial')),
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('requested','confirmed','declined','cancelled','done','missed')),
  starts_at TEXT NOT NULL, -- UTC ISO
  minutes INTEGER NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  -- Only for a trial asked on the public page.
  guest_name TEXT,
  guest_email TEXT,
  guest_phone TEXT,
  used_credit INTEGER NOT NULL DEFAULT 0,
  recap TEXT, -- lesson notes the tutor shared
  token TEXT UNIQUE, -- the guest's private page for a trial
  place TEXT NOT NULL DEFAULT '', -- where or how a trial takes place
  cancelled_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS bookings_tutor ON bookings (tutor_id, starts_at);
CREATE INDEX IF NOT EXISTS bookings_student ON bookings (student_id, starts_at);
-- Lesson credits: +1 given, -1 used. The balance is the sum.
CREATE TABLE IF NOT EXISTS lesson_credits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tutor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  change INTEGER NOT NULL,
  reason TEXT NOT NULL,
  key TEXT UNIQUE, -- stops the same missed class giving two credits
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS lesson_credits_student ON lesson_credits (student_id, tutor_id);
CREATE TABLE IF NOT EXISTS pay_rates (
  tutor_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  basis TEXT NOT NULL CHECK (basis IN ('hour','lesson','student')),
  amount_cents INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS pay_adjustments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tutor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  month TEXT NOT NULL, -- YYYY-MM
  amount_cents INTEGER NOT NULL,
  note TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- A month marked paid keeps its own copy, so later changes never alter a payslip.
CREATE TABLE IF NOT EXISTS payslips (
  tutor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  month TEXT NOT NULL,
  total_cents INTEGER NOT NULL,
  detail TEXT NOT NULL,
  paid_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (tutor_id, month)
);

-- ---------- Speaking practice ----------
CREATE TABLE IF NOT EXISTS speaking_tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  prompt TEXT NOT NULL,
  tips TEXT NOT NULL DEFAULT '',
  language TEXT NOT NULL DEFAULT 'en-GB',
  prep_seconds INTEGER NOT NULL DEFAULT 60,
  speak_seconds INTEGER NOT NULL DEFAULT 120,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft','published')),
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS speaking_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  task_id INTEGER NOT NULL REFERENCES speaking_tasks(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stored_path TEXT NOT NULL,
  mime TEXT NOT NULL,
  seconds INTEGER NOT NULL,
  transcript TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'sent' CHECK (status IN ('sent','released')),
  review TEXT, -- first marking, for the tutor only
  review_error TEXT,
  scores TEXT, -- JSON the tutor released
  feedback TEXT,
  reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  released_at TEXT
);
CREATE INDEX IF NOT EXISTS speaking_attempts_user ON speaking_attempts (user_id, task_id);

-- ---------- Written ACCA mocks ----------
CREATE TABLE IF NOT EXISTS acca_written (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  paper TEXT NOT NULL,
  mock TEXT NOT NULL, -- key in content/acca/written
  started_at TEXT NOT NULL,
  deadline_at TEXT, -- null when taken without a clock
  answers TEXT NOT NULL DEFAULT '{}',
  submitted_at TEXT,
  self_marks TEXT, -- JSON: marking point key -> marks the learner gave themselves
  marking_status TEXT NOT NULL DEFAULT 'none' CHECK (marking_status IN ('none','sent','released')),
  sent_at TEXT,
  review TEXT, -- first marking, for the marker only
  review_error TEXT,
  marks TEXT, -- JSON the marker released
  feedback TEXT,
  marker_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  released_at TEXT
);
CREATE INDEX IF NOT EXISTS acca_written_user ON acca_written (user_id, paper);
-- Tutors the owner trusts to mark written ACCA mocks.
CREATE TABLE IF NOT EXISTS acca_markers (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE
);

-- ---------- Skills courses ----------
-- A certificate given for a Skills course (content/skills). The name is kept as printed.
CREATE TABLE IF NOT EXISTS skill_certificates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course TEXT NOT NULL,
  name TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  code TEXT NOT NULL UNIQUE,
  mock_id INTEGER,
  issued_on TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, course)
);

-- ---------- Plans ----------
-- Paid until this local date. No row: never paid (a free year is worked out from offer.ts).
CREATE TABLE IF NOT EXISTS subscriptions (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan TEXT NOT NULL,
  paid_until TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, plan)
);
CREATE TABLE IF NOT EXISTS plan_payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan TEXT NOT NULL,
  units INTEGER NOT NULL, -- children, or 1
  months INTEGER NOT NULL,
  amount_cents INTEGER NOT NULL,
  method TEXT NOT NULL CHECK (method IN ('card','transfer','gift')),
  ref TEXT NOT NULL UNIQUE,
  checkout_id TEXT,
  status TEXT NOT NULL DEFAULT 'started' CHECK (status IN ('started','sent','paid','failed','cancelled')),
  payer_note TEXT NOT NULL DEFAULT '', -- e.g. the transfer number the family typed
  receipt_no TEXT,
  covers_from TEXT,
  covers_until TEXT,
  confirmed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  paid_at TEXT
);

-- ---------- Phone alerts, voice and photo settings ----------
CREATE TABLE IF NOT EXISTS push_subscriptions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  device TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Work done on saved lessons without a connection, already stored once.
CREATE TABLE IF NOT EXISTS offline_done (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- What a parent allows a home schooled child to use in the Ask helper.
CREATE TABLE IF NOT EXISTS child_settings (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  voice INTEGER NOT NULL DEFAULT 0,
  photo INTEGER NOT NULL DEFAULT 1
);
`;
