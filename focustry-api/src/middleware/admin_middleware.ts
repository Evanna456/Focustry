import { db } from '../database/kysely_mariadb/database';
import { confirmHash } from '../app/encryption/bcrypt';
import { htmlSpecialChars } from '../app/support/string';
import dayjs from 'dayjs';

export async function adminMiddleware(req: any, res: any, next: any) {
  let ipAddress: string = req.headers['cf-connecting-ip'];
  if (ipAddress == undefined) {
    ipAddress = req.ip;
  }
  if (
    req.headers['session_id'] == undefined ||
    req.headers['session_token'] == undefined ||
    ipAddress == undefined
  ) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const session = await db
    .selectFrom('sessions')
    .selectAll()
    .select(db.fn.countAll<number>().as('count'))
    .where('session_id', '=', req.headers['session_id'])
    .where('ip_address', '=', ipAddress)
    .where('session_expiry', '>', new Date(dayjs().format('YYYY-MM-DD HH:mm:ss')))
    .execute();
  if (session[0].count == 1 && session[0].role_id == 0) {
    if (confirmHash(req.headers['session_token'], session[0].session_token) == true) {
      req.user_id = session[0].user_id;
      next();
    } else {
      await db
        .updateTable('sessions')
        .set({
          role_id: 4,
        })
        .where('user_id', '=', session[0].user_id)
        .execute();
      return res.status(403).json({ message: 'Forbidden' });
    }
  } else if (session[0].count == 1 && session[0].role_id == 4) {
    return res.status(403).json({ message: 'Forbidden' });
  } else {
    return res.status(401).json({ message: 'Unauthorized' });
  }
}
