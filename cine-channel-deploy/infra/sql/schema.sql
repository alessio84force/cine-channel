CREATE TABLE creators (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  avatar_url TEXT,
  show_in_leaderboard BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE subscriptions (
  id SERIAL PRIMARY KEY,
  creator_id INTEGER REFERENCES creators(id),
  user_id INTEGER,
  status TEXT CHECK (status IN ('active','cancelled')),
  started_at TIMESTAMP DEFAULT now(),
  expires_at TIMESTAMP
);

CREATE INDEX idx_subscriptions_creator_status ON subscriptions(creator_id, status);
