-- Schema for One Thing Out

-- Users table to store authenticated user IDs
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Releases table to store user entries
CREATE TABLE IF NOT EXISTS releases (
    id SERIAL PRIMARY KEY,
    user_id TEXT REFERENCES users(id),
    item_name TEXT NOT NULL,
    thoughts TEXT[] NOT NULL,
    feeling TEXT NOT NULL,
    motivation TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster lookups by user_id
CREATE INDEX IF NOT EXISTS idx_releases_user_id ON releases(user_id);
