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
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const database_1 = require("../database/kysely_mariadb/database");
function authMiddleware(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        let ipAddress = req.headers['cf-connecting-ip'];
        if (ipAddress == undefined) {
            ipAddress = req.ip;
        }
        if (ipAddress == undefined) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const ipWhiteList = yield database_1.db
            .selectFrom('ip_whitelists')
            .select(database_1.db.fn.countAll().as('count'))
            .where('ip_address', '=', ipAddress)
            .execute();
        if (ipWhiteList[0].count != 0) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        req.ip_address = ipAddress;
        next();
    });
}
//# sourceMappingURL=auth_middleware.js.map