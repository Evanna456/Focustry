import { Kysely, sql } from 'kysely';
import Sessions from '../../../models/sessions';

export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('sessions')
    .addColumn('user_id', 'integer')
    .addColumn('role_id', 'integer')
    .addColumn('ip_address', 'varchar(255)')
    .addColumn('session_id', 'varchar(255)')
    .addColumn('session_token', 'varchar(255)')
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('session_expiry', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();

  await sql<Sessions>`ALTER TABLE sessions ENGINE = MEMORY;`.execute(db);
  await sql<Sessions>`CREATE OR REPLACE UNIQUE INDEX session_id ON sessions(session_id) USING HASH;`.execute(
    db
  );
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('sessions').execute();
}
