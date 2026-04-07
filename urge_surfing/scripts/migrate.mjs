import { neon } from '@neondatabase/serverless';

const sql = neon(
  'postgresql://neondb_owner:npg_ivQcS1YfzWR8@ep-empty-unit-an3kednr-pooler.c-6.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
);

async function migrate() {
  await sql`
    CREATE TABLE IF NOT EXISTS urge_surf_sessions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      body_location TEXT,
      sensation_description TEXT,
      reflection_note TEXT,
      completed BOOLEAN NOT NULL DEFAULT false
    )
  `;
  console.log('✅ urge_surf_sessions table created (or already exists).');
}

migrate().catch((e) => { console.error(e); process.exit(1); });
