-- Better Auth (self-hosted) tables on D1. Schema generated from
-- better-auth 1.7.31 core tables (user/session/account/verification)
-- plus rateLimit for database-backed rate limiting. Dates are ISO
-- text, booleans integers, per the Kysely SQLite dialect.
--
-- Linking: auth identity maps onto study_users by verified email in
-- src/lib/study/identity.ts, so the existing owner row (id 'owner')
-- and any invited user's row keep their progress when they sign up
-- with the same email. No study_users change in this migration.
--
-- DEPLOY ORDER: apply this migration BEFORE deploying the auth code
-- (auth endpoints 503/fail without these tables; study data code is
-- unaffected). Apply: paste into the D1 console for database
-- 'personal-website', or npx wrangler d1 migrations apply DB --remote
-- Rollback: DROP TABLE rateLimit, verification, account, session,
-- "user"; (auth accounts are lost; study progress is untouched).

CREATE TABLE "user" (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  emailVerified INTEGER NOT NULL DEFAULT 0,
  image TEXT,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

CREATE TABLE session (
  id TEXT PRIMARY KEY,
  expiresAt TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  ipAddress TEXT,
  userAgent TEXT,
  userId TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);
CREATE INDEX idx_session_user_id ON session(userId);

CREATE TABLE account (
  id TEXT PRIMARY KEY,
  accountId TEXT NOT NULL,
  providerId TEXT NOT NULL,
  userId TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  accessToken TEXT,
  refreshToken TEXT,
  idToken TEXT,
  accessTokenExpiresAt TEXT,
  refreshTokenExpiresAt TEXT,
  scope TEXT,
  password TEXT,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
CREATE INDEX idx_account_user_id ON account(userId);

CREATE TABLE verification (
  id TEXT PRIMARY KEY,
  identifier TEXT NOT NULL,
  value TEXT NOT NULL,
  expiresAt TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
CREATE INDEX idx_verification_identifier ON verification(identifier);

CREATE TABLE rateLimit (
  id TEXT PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  count INTEGER NOT NULL,
  lastRequest INTEGER NOT NULL
);
