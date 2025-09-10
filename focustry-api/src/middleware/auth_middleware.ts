import { db } from '../database/kysely_mariadb/database';

export async function authMiddleware(req: any, res: any, next: any) {
  let ipAddress: string = req.headers['cf-connecting-ip'];
  if (ipAddress == undefined) {
    ipAddress = req.ip;
  }
  if (ipAddress == undefined) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const ipWhiteList = await db
    .selectFrom('ip_whitelists')
    .select(db.fn.countAll<number>().as('count'))
    .where('ip_address', '=', ipAddress)
    .execute();
  if (ipWhiteList[0].count != 0) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  req.ip_address = ipAddress;
  next();
}
