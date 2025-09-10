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
const bcrypt_1 = require("../app/encryption/bcrypt");
const numbers_1 = require("../app/support/numbers");
const database_1 = require("../database/kysely_mariadb/database");
const v4_1 = require("zod/v4");
const dayjs_1 = __importDefault(require("dayjs"));
class UserController extends controller_1.default {
    getUsersV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const users = yield database_1.db
                .selectFrom('users')
                .select(['id', 'role', 'role_id', 'firstname', 'lastname'])
                .where('role_id', '!=', 0)
                .execute();
            return res.status(200).json(users);
        });
    }
    toggleUserAccountV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const userValidation = v4_1.z.object({
                user_id: v4_1.z.number(),
                toggle_status: v4_1.z.boolean(),
            });
            const data = {
                user_id: parseInt((0, string_1.htmlSpecialChars)(req.body.user_id)),
                toggle_status: JSON.parse((0, string_1.htmlSpecialChars)(req.body.toggle_status)),
            };
            const result = userValidation.safeParse(data);
            if (!result.success) {
                return res.status(400).json({ message: result.error.issues[0].message });
            }
            const user = yield database_1.db
                .selectFrom('users')
                .select(['id', 'role', 'role_id'])
                .where('id', '=', result.data.user_id)
                .execute();
            if (user[0].role == 'physician' && req.body.toggle_status == false) {
                yield database_1.db
                    .updateTable('users')
                    .set({
                    role_id: 5,
                })
                    .where('id', '=', result.data.user_id)
                    .execute();
                return res.status(200).json({ message: user[0].role + 'xxx' + result.data.toggle_status });
            }
            else if (user[0].role == 'physician' && req.body.toggle_status == true) {
                yield database_1.db
                    .updateTable('users')
                    .set({
                    role_id: 1,
                })
                    .where('id', '=', result.data.user_id)
                    .execute();
                return res.status(200).json({ message: 'Success' });
            }
        });
    }
    generateResetTokenV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const userValidation = v4_1.z.object({
                user_id: v4_1.z.number(),
            });
            const requestData = {
                user_id: parseInt((0, string_1.htmlSpecialChars)(req.body.user_id)),
            };
            const result = userValidation.safeParse(requestData);
            if (!result.success) {
                return res.status(400).json({ message: result.error.issues[0].message });
            }
            let responseData = {
                rem_token: (0, string_1.secureRandomString)((0, numbers_1.randomNumber)(40, 45)),
            };
            yield database_1.db
                .updateTable('users')
                .set({
                rem_token: (0, bcrypt_1.hash)(responseData.rem_token),
                rem_token_expiry: new Date((0, dayjs_1.default)().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss')),
            })
                .where('id', '=', result.data.user_id)
                .execute();
            return res.status(200).json(responseData.rem_token);
        });
    }
}
exports.default = UserController;
//# sourceMappingURL=user_controller.js.map