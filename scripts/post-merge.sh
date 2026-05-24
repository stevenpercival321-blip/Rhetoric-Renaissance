#!/bin/bash
set -e

npm install

node -e "
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
Promise.all([
  pool.query(\`CREATE TABLE IF NOT EXISTS used_stripe_session_ids (
    session_id VARCHAR PRIMARY KEY,
    user_id VARCHAR NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    used_at TIMESTAMP DEFAULT NOW()
  )\`),
  pool.query(\`CREATE TABLE IF NOT EXISTS pending_checkout_sessions (
    stripe_session_id VARCHAR PRIMARY KEY,
    user_id VARCHAR NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW()
  )\`),
  pool.query(\`ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_current_period_end TIMESTAMP\`),
]).then(() => { pool.end(); process.exit(0); }).catch(e => { console.error(e); pool.end(); process.exit(1); });
"
