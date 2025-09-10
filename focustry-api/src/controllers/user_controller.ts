import Controller from './controller';
import { htmlSpecialChars, secureRandomString } from '../app/support/string';
import { hash } from '../app/encryption/bcrypt';
import { randomNumber } from '../app/support/numbers';
import { db } from '../database/kysely_mariadb/database';
import { z } from 'zod/v4';
import dayjs from 'dayjs';

export default class UserController extends Controller {
  async getUsersV1(req: any, res: any) {
    const users = await db
      .selectFrom('users')
      .select(['id', 'role', 'role_id', 'firstname', 'lastname'])
      .where('role_id', '!=', 0)
      .execute();
    return res.status(200).json(users);
  }
  async toggleUserAccountV1(req: any, res: any) {
    const userValidation = z.object({
      user_id: z.number(),
      toggle_status: z.boolean(),
    });
    const data = {
      user_id: parseInt(htmlSpecialChars(req.body.user_id)),
      toggle_status: JSON.parse(htmlSpecialChars(req.body.toggle_status)),
    };
    const result = userValidation.safeParse(data);
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues[0].message });
    }
    const user = await db
      .selectFrom('users')
      .select(['id', 'role', 'role_id'])
      .where('id', '=', result.data.user_id)
      .execute();
    if (user[0].role == 'physician' && req.body.toggle_status == false) {
      await db
        .updateTable('users')
        .set({
          role_id: 5,
        })
        .where('id', '=', result.data.user_id)
        .execute();
      return res.status(200).json({ message: user[0].role + 'xxx' + result.data.toggle_status });
    } else if (user[0].role == 'physician' && req.body.toggle_status == true) {
      await db
        .updateTable('users')
        .set({
          role_id: 1,
        })
        .where('id', '=', result.data.user_id)
        .execute();
      return res.status(200).json({ message: 'Success' });
    }
  }
  async generateResetTokenV1(req: any, res: any) {
    const userValidation = z.object({
      user_id: z.number(),
    });
    const requestData = {
      user_id: parseInt(htmlSpecialChars(req.body.user_id)),
    };
    const result = userValidation.safeParse(requestData);
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues[0].message });
    }
    let responseData = {
      rem_token: secureRandomString(randomNumber(40, 45)),
    };
    await db
      .updateTable('users')
      .set({
        rem_token: hash(responseData.rem_token),
        rem_token_expiry: new Date(dayjs().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss')),
      })
      .where('id', '=', result.data.user_id)
      .execute();
    return res.status(200).json(responseData.rem_token);
  }
}
