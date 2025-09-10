import Controller from './controller';
import { htmlSpecialChars, secureRandomString } from '../app/support/string';
import { randomNumber } from '../app/support/numbers';
import { hash, confirmHash } from '../app/encryption/bcrypt';
import { db } from '../database/kysely_mariadb/database';
import { z } from 'zod/v4';
import dayjs from 'dayjs';

export default class AuthController extends Controller {
  async signInV1(req: any, res: any) {
    const userValidation = z.object({
      username: z
        .string()
        .max(255)
        .regex(/^[a-zA-Z0-9]+$/, 'Username should only contain letters and numbers'),
      password: z
        .string()
        .regex(
          /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
          'Minimum eight characters, at least one uppercase letter, one lowercase letter and one number'
        ),
    });
    const data = {
      username: htmlSpecialChars(req.body.username),
      password: htmlSpecialChars(req.body.password),
    };
    const result = userValidation.safeParse(data);
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues[0].message });
    }
    let user = await db
      .selectFrom('users')
      .select(['id', 'role_id', 'firstname', 'lastname', 'username', 'password'])
      .select(db.fn.countAll<number>().as('count'))
      .where((eb) =>
        eb.or([eb('email', '=', result.data.username), eb('username', '=', result.data.username)])
      )
      .execute();
    if (user[0].count == 0) {
      return res.status(400).json({ message: 'Wrong username or password' });
    } else if (user[0].count == 1) {
      if (confirmHash(result.data.password, user[0].password) == true) {
        const session = await db
          .selectFrom('sessions')
          .select(db.fn.countAll<number>().as('count'))
          .where('session_id', '=', result.data.username)
          .execute();
        const newSession = {
          user_id: user[0].id,
          role_id: user[0].role_id,
          session_id: user[0].username,
          session_token: user[0].username + secureRandomString(randomNumber(40, 45)),
          session_expiry: dayjs().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss'),
          ip_address: req.ip_address,
        };
        if (
          (session[0].count == 1 && user[0].role_id == 0) ||
          user[0].role_id == 4 ||
          user[0].role_id == 5
        ) {
          await db
            .updateTable('sessions')
            .set({
              role_id: user[0].role_id,
              session_token: hash(newSession.session_token, 2),
              session_expiry: new Date(dayjs().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss')),
              ip_address: newSession.ip_address,
            })
            .where('session_id', '=', result.data.username)
            .execute();
          await db
            .updateTable('users')
            .set({
              last_login: new Date(dayjs().format()),
            })
            .where('id', '=', newSession.user_id)
            .execute();
          delete user[0].id;
          delete user[0].password;
          return res.status(200).json(Object.assign(user[0], newSession));
        } else if (session[0].count == 0 && user[0].role_id == 1) {
          return res.status(400).json({ message: 'Account is Disabled, Contact Admin' });
        } else if (session[0].count == 0 && user[0].role_id == 2) {
          return res.status(400).json({ message: 'Contact admin to activate your account' });
        } else if (
          (session[0].count == 0 && user[0].role_id == 0) ||
          user[0].role_id == 4 ||
          user[0].role_id == 5
        ) {
          await db
            .insertInto('sessions')
            .values({
              user_id: newSession.user_id,
              role_id: newSession.role_id,
              session_id: newSession.session_id,
              session_token: hash(newSession.session_token, 2),
              session_expiry: new Date(newSession.session_expiry),
              ip_address: req.ip_address,
            })
            .execute();
          await db
            .updateTable('users')
            .set({
              last_login: new Date(dayjs().format('YYYY-MM-DD HH:mm:ss')),
            })
            .where('id', '=', newSession.user_id)
            .execute();
          delete user[0].id;
          delete user[0].password;
          return res.status(200).json(Object.assign(user[0], newSession));
        }
      } else {
        return res.status(400).json({ message: 'Wrong username or password' });
      }
    }
  }
  async refreshSessionV1(req: any, res: any) {
    const session = await db
      .selectFrom('sessions')
      .selectAll()
      .select(db.fn.countAll<number>().as('count'))
      .where('user_id', '=', req.user_id)
      .execute();
    const date1 = dayjs().format('YYYY-MM-DD HH:mm:ss');
    const date2 = dayjs(session[0].session_expiry);
    const timeDifference = date2.diff(date1);
    const newSessionExpiry = new Date(dayjs().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss'));
    if (timeDifference > 0 && timeDifference <= 300000) {
      await db
        .updateTable('sessions')
        .set({
          session_expiry: newSessionExpiry,
        })
        .where('user_id', '=', req.user_id)
        .execute();
      return res.status(200).json({ session_expiry: newSessionExpiry });
    } else if (timeDifference <= 0) {
      return res.status(408).json({ message: 'Request Timeout' });
    } else {
      return res.status(400).json({ message: 'Bad Request' });
    }
  }
  async signUpV1(req: any, res: any) {
    const userValidation = z.object({
      role: z.string(),
      role_id: z.number(),
      firstname: z.string().min(1).max(255),
      lastname: z.string().min(1).max(255),
      email: z.email().min(1).max(255),
      username: z
        .string()
        .min(1)
        .max(255)
        .regex(/^[a-zA-Z0-9]+$/, 'Username should only contain letters and numbers'),
      password: z
        .string()
        .regex(
          /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
          'Password should contain a minimum eight characters, at least one uppercase letter, one lowercase letter and one number'
        ),
    });
    const data = {
      role: 'physician',
      role_id: 2,
      firstname: htmlSpecialChars(req.body.firstname),
      lastname: htmlSpecialChars(req.body.lastname),
      email: htmlSpecialChars(req.body.email),
      username: htmlSpecialChars(req.body.username),
      password: htmlSpecialChars(req.body.password),
    };
    const result = userValidation.safeParse(data);
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues[0].message });
    }
    const user = await db
      .selectFrom('users')
      .select(db.fn.countAll<number>().as('count'))
      .where((eb) =>
        eb.or([eb('email', '=', result.data.email), eb('username', '=', result.data.username)])
      )
      .execute();
    if (user[0].count == 0) {
      await db
        .insertInto('users')
        .values({
          role: result.data.role,
          role_id: result.data.role_id,
          firstname: result.data.firstname,
          lastname: result.data.lastname,
          email: result.data.email,
          username: result.data.username,
          password: hash(result.data.password),
          mfa_enabled: false,
          created_at: new Date(dayjs().format('YYYY-MM-DD HH:mm:ss')),
          mfa_token_expiry: new Date(dayjs().format('YYYY-MM-DD HH:mm:ss')),
          account_expiry: new Date(dayjs().add(3, 'hours').format('YYYY-MM-DD HH:mm:ss')),
          last_login: new Date(dayjs().format('YYYY-MM-DD HH:mm:ss')),
          rem_token_expiry: new Date(dayjs().format('YYYY-MM-DD HH:mm:ss')),
        })
        .execute();
      return res.status(200).json({ message: 'Success' });
    } else if (user[0].count > 0) {
      return res.status(400).json({ message: 'Email or username already exist' });
    }
  }
  async resetPasswordV1(req: any, res: any) {
    const userValidation = z.object({
      user_id: z.number(),
      password: z
        .string()
        .regex(
          /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
          'Password should contain a minimum eight characters, at least one uppercase letter, one lowercase letter and one number'
        ),
      rem_token: z.string(),
    });
    const requestData = {
      user_id: req.body.user_id,
      password: htmlSpecialChars(req.body.password),
      rem_token: htmlSpecialChars(req.body.rem_token),
    };
    const result = userValidation.safeParse(requestData);
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues[0].message });
    }
    const user = await db
      .selectFrom('users')
      .select([db.fn.countAll<number>().as('count'), 'id', 'rem_token', 'rem_token_expiry'])
      .where('id', '=', result.data.user_id)
      .execute();
    if (
      user[0].count == 0 ||
      dayjs(dayjs().format('YYYY-MM-DD HH:mm:ss')).isBefore(user[0].rem_token_expiry) == false
    ) {
      return res.status(400).json({ message: 'Bad Request' });
    }
    await db
      .updateTable('users')
      .set({
        password: hash(result.data.password),
        rem_token_expiry: new Date(dayjs().format('YYYY-MM-DD HH:mm:ss')),
      })
      .where('id', '=', result.data.user_id)
      .execute();
    return res.status(200).json({ message: 'Success' });
  }
  async signOutV1(req: any, res: any) {
    await db.deleteFrom('sessions').where('user_id', '=', req.user_id).execute();
    return res.status(200).json({ message: 'Success' });
  }
}
