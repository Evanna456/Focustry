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
exports.authenticatedMiddleware = authenticatedMiddleware;
const database_1 = require("../database/kysely_mariadb/database");
const bcrypt_1 = require("../app/encryption/bcrypt");
const dayjs_1 = __importDefault(require("dayjs"));
function authenticatedMiddleware(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        let ipAddress = req.headers['cf-connecting-ip'];
        if (ipAddress == undefined) {
            ipAddress = req.ip;
        }
        if (req.headers['session_id'] == undefined ||
            req.headers['session_token'] == undefined ||
            ipAddress == undefined) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const session = yield database_1.db
            .selectFrom('sessions')
            .selectAll()
            .select(database_1.db.fn.countAll().as('count'))
            .where('session_id', '=', req.headers['session_id'])
            .where('ip_address', '=', ipAddress)
            .where('session_expiry', '>', new Date((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')))
            .execute();
        if ((session[0].count == 1 && session[0].role_id == 0) || session[0].role_id == 5) {
            if ((0, bcrypt_1.confirmHash)(req.headers['session_token'], session[0].session_token) == true) {
                req.user_id = session[0].user_id;
                next();
            }
            else {
                yield database_1.db
                    .updateTable('sessions')
                    .set({
                    role_id: 4,
                })
                    .where('user_id', '=', session[0].user_id)
                    .execute();
                return res.status(403).json({ message: 'Forbidden' });
            }
        }
        else if (session[0].count == 1 && session[0].role_id == 4) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        else {
            return res.status(401).json({ message: 'Unauthorized' });
        }
    });
}
//# sourceMappingURL=authenticated_middleware.js.map