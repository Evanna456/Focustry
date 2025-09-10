import cron from 'node-cron';
import { sql } from 'kysely';
import { db } from '../database/kysely_mariadb/database';
import dayjs from 'dayjs';
import Sessions from '../models/sessions';

cron.schedule('*/30 * * * *', function freeSession(): void {
  console.log('freeing sessions every 30 minutes');
  db.deleteFrom('sessions')
    .where('session_expiry', '<=', new Date(dayjs().format('YYYY-MM-DD HH:mm:ss')))
    .execute();
  sql<Sessions>`ALTER TABLE sessions ENGINE = MEMORY;`.execute(db);
});

/*
cron.schedule('0 * * * *', function invalidSignups(): void {
  console.log('removing expired signups every hour');
  db.deleteFrom('users')
    .where('role_id', '=', 1)
    .execute();
});
*/
