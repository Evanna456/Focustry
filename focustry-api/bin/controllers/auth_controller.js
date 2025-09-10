"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const controller_1 = __importDefault(require("./controller"));
const string_1 = require("../app/support/string");
const numbers_1 = require("../app/support/numbers");
const bcrypt_1 = require("../app/encryption/bcrypt");
const database_1 = require("../database/kysely_mariadb/database");
const v4_1 = require("zod/v4");
const dayjs_1 = __importDefault(require("dayjs"));
class AuthController extends controller_1.default {
    signInV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const userValidation = v4_1.z.object({
                username: v4_1.z
                    .string()
                    .max(255)
                    .regex(/^[a-zA-Z0-9]+$/, 'Username should only contain letters and numbers'),
                password: v4_1.z
                    .string()
                    .regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, 'Minimum eight characters, at least one uppercase letter, one lowercase letter and one number'),
            });
            const data = {
                username: (0, string_1.htmlSpecialChars)(req.body.username),
                password: (0, string_1.htmlSpecialChars)(req.body.password),
            };
            const result = userValidation.safeParse(data);
            if (!result.success) {
                return res.status(400).json({ message: result.error.issues[0].message });
            }
            let user = yield database_1.db
                .selectFrom('users')
                .select(['id', 'role_id', 'firstname', 'lastname', 'username', 'password'])
                .select(database_1.db.fn.countAll().as('count'))
                .where((eb) => eb.or([eb('email', '=', result.data.username), eb('username', '=', result.data.username)]))
                .execute();
            if (user[0].count == 0) {
                return res.status(400).json({ message: 'Wrong username or password' });
            }
            else if (user[0].count == 1) {
                if ((0, bcrypt_1.confirmHash)(result.data.password, user[0].password) == true) {
                    const session = yield database_1.db
                        .selectFrom('sessions')
                        .select(database_1.db.fn.countAll().as('count'))
                        .where('session_id', '=', result.data.username)
                        .execute();
                    const newSession = {
                        user_id: user[0].id,
                        role_id: user[0].role_id,
                        session_id: user[0].username,
                        session_token: user[0].username + (0, string_1.secureRandomString)((0, numbers_1.randomNumber)(40, 45)),
                        session_expiry: (0, dayjs_1.default)().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss'),
                        ip_address: req.ip_address,
                    };
                    if ((session[0].count == 1 && user[0].role_id == 0) ||
                        user[0].role_id == 4 ||
                        user[0].role_id == 5) {
                        yield database_1.db
                            .updateTable('sessions')
                            .set({
                            role_id: user[0].role_id,
                            session_token: (0, bcrypt_1.hash)(newSession.session_token, 2),
                            session_expiry: new Date((0, dayjs_1.default)().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss')),
                            ip_address: newSession.ip_address,
                        })
                            .where('session_id', '=', result.data.username)
                            .execute();
                        yield database_1.db
                            .updateTable('users')
                            .set({
                            last_login: new Date((0, dayjs_1.default)().format()),
                        })
                            .where('id', '=', newSession.user_id)
                            .execute();
                        delete user[0].id;
                        delete user[0].password;
                        return res.status(200).json(Object.assign(user[0], newSession));
                    }
                    else if (session[0].count == 0 && user[0].role_id == 1) {
                        return res.status(400).json({ message: 'Account is Disabled, Contact Admin' });
                    }
                    else if (session[0].count == 0 && user[0].role_id == 2) {
                        return res.status(400).json({ message: 'Contact admin to activate your account' });
                    }
                    else if ((session[0].count == 0 && user[0].role_id == 0) ||
                        user[0].role_id == 4 ||
                        user[0].role_id == 5) {
                        yield database_1.db
                            .insertInto('sessions')
                            .values({
                            user_id: newSession.user_id,
                            role_id: newSession.role_id,
                            session_id: newSession.session_id,
                            session_token: (0, bcrypt_1.hash)(newSession.session_token, 2),
                            session_expiry: new Date(newSession.session_expiry),
                            ip_address: req.ip_address,
                        })
                            .execute();
                        yield database_1.db
                            .updateTable('users')
                            .set({
                            last_login: new Date((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')),
                        })
                            .where('id', '=', newSession.user_id)
                            .execute();
                        delete user[0].id;
                        delete user[0].password;
                        return res.status(200).json(Object.assign(user[0], newSession));
                    }
                }
                else {
                    return res.status(400).json({ message: 'Wrong username or password' });
                }
            }
        });
    }
    refreshSessionV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const session = yield database_1.db
                .selectFrom('sessions')
                .selectAll()
                .select(database_1.db.fn.countAll().as('count'))
                .where('user_id', '=', req.user_id)
                .execute();
            const date1 = (0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss');
            const date2 = (0, dayjs_1.default)(session[0].session_expiry);
            const timeDifference = date2.diff(date1);
            const newSessionExpiry = new Date((0, dayjs_1.default)().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss'));
            if (timeDifference > 0 && timeDifference <= 300000) {
                yield database_1.db
                    .updateTable('sessions')
                    .set({
                    session_expiry: newSessionExpiry,
                })
                    .where('user_id', '=', req.user_id)
                    .execute();
                return res.status(200).json({ session_expiry: newSessionExpiry });
            }
            else if (timeDifference <= 0) {
                return res.status(408).json({ message: 'Request Timeout' });
            }
            else {
                return res.status(400).json({ message: 'Bad Request' });
            }
        });
    }
    signUpV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const userValidation = v4_1.z.object({
                role: v4_1.z.string(),
                role_id: v4_1.z.number(),
                firstname: v4_1.z.string().min(1).max(255),
                lastname: v4_1.z.string().min(1).max(255),
                email: v4_1.z.email().min(1).max(255),
                username: v4_1.z
                    .string()
                    .min(1)
                    .max(255)
                    .regex(/^[a-zA-Z0-9]+$/, 'Username should only contain letters and numbers'),
                password: v4_1.z
                    .string()
                    .regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, 'Password should contain a minimum eight characters, at least one uppercase letter, one lowercase letter and one number'),
            });
            const data = {
                role: 'physician',
                role_id: 2,
                firstname: (0, string_1.htmlSpecialChars)(req.body.firstname),
                lastname: (0, string_1.htmlSpecialChars)(req.body.lastname),
                email: (0, string_1.htmlSpecialChars)(req.body.email),
                username: (0, string_1.htmlSpecialChars)(req.body.username),
                password: (0, string_1.htmlSpecialChars)(req.body.password),
            };
            const result = userValidation.safeParse(data);
            if (!result.success) {
                return res.status(400).json({ message: result.error.issues[0].message });
            }
            const user = yield database_1.db
                .selectFrom('users')
                .select(database_1.db.fn.countAll().as('count'))
                .where((eb) => eb.or([eb('email', '=', result.data.email), eb('username', '=', result.data.username)]))
                .execute();
            if (user[0].count == 0) {
                yield database_1.db
                    .insertInto('users')
                    .values({
                    role: result.data.role,
                    role_id: result.data.role_id,
                    firstname: result.data.firstname,
                    lastname: result.data.lastname,
                    email: result.data.email,
                    username: result.data.username,
                    password: (0, bcrypt_1.hash)(result.data.password),
                    mfa_enabled: false,
                    created_at: new Date((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')),
                    mfa_token_expiry: new Date((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')),
                    account_expiry: new Date((0, dayjs_1.default)().add(3, 'hours').format('YYYY-MM-DD HH:mm:ss')),
                    last_login: new Date((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')),
                    rem_token_expiry: new Date((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')),
                })
                    .execute();
                return res.status(200).json({ message: 'Success' });
            }
            else if (user[0].count > 0) {
                return res.status(400).json({ message: 'Email or username already exist' });
            }
        });
    }
    resetPasswordV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const userValidation = v4_1.z.object({
                user_id: v4_1.z.number(),
                password: v4_1.z
                    .string()
                    .regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, 'Password should contain a minimum eight characters, at least one uppercase letter, one lowercase letter and one number'),
                rem_token: v4_1.z.string(),
            });
            const requestData = {
                user_id: req.body.user_id,
                password: (0, string_1.htmlSpecialChars)(req.body.password),
                rem_token: (0, string_1.htmlSpecialChars)(req.body.rem_token),
            };
            const result = userValidation.safeParse(requestData);
            if (!result.success) {
                return res.status(400).json({ message: result.error.issues[0].message });
            }
            const user = yield database_1.db
                .selectFrom('users')
                .select([database_1.db.fn.countAll().as('count'), 'id', 'rem_token', 'rem_token_expiry'])
                .where('id', '=', result.data.user_id)
                .execute();
            if (user[0].count == 0 ||
                (0, dayjs_1.default)((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')).isBefore(user[0].rem_token_expiry) == false) {
                return res.status(400).json({ message: 'Bad Request' });
            }
            yield database_1.db
                .updateTable('users')
                .set({
                password: (0, bcrypt_1.hash)(result.data.password),
                rem_token_expiry: new Date((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')),
            })
                .where('id', '=', result.data.user_id)
                .execute();
            return res.status(200).json({ message: 'Success' });
        });
    }
    signOutV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            yield database_1.db.deleteFrom('sessions').where('user_id', '=', req.user_id).execute();
            return res.status(200).json({ message: 'Success' });
        });
    }
}
exports.default = AuthController;
//# sourceMappingURL=auth_controller.js.map