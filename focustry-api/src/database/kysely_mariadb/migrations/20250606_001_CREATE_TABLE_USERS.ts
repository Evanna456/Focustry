import { Kysely, sql } from 'kysely';

export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('users')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('role', 'varchar(20)')
    .addColumn('role_id', 'integer')
    .addColumn('firstname', 'varchar(255)')
    .addColumn('lastname', 'varchar(255)')
    .addColumn('email', 'varchar(255)')
    .addColumn('username', 'varchar(255)')
    .addColumn('password', 'varchar(255)')
    .addColumn('mobile_token', 'varchar(255)')
    .addColumn('mobile_token_expiry', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('mfa_enabled', 'boolean')
    .addColumn('mfa_token', 'varchar(255)')
    .addColumn('mfa_token_expiry', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('rem_token', 'varchar(255)')
    .addColumn('rem_token_expiry', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('account_expiry', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('last_login', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('users').execute();
}
