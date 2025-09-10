"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_cron_1 = __importDefault(require("node-cron"));
const kysely_1 = require("kysely");
const database_1 = require("../database/kysely_mariadb/database");
const dayjs_1 = __importDefault(require("dayjs"));
node_cron_1.default.schedule('*/30 * * * *', function freeSession() {
    console.log('freeing sessions every 30 minutes');
    database_1.db.deleteFrom('sessions')
        .where('session_expiry', '<=', new Date((0, dayjs_1.default)().format('YYYY-MM-DD HH:mm:ss')))
        .execute();
    (0, kysely_1.sql) `ALTER TABLE sessions ENGINE = MEMORY;`.execute(database_1.db);
});
/*
cron.schedule('0 * * * *', function invalidSignups(): void {
  console.log('removing expired signups every hour');
  db.deleteFrom('users')
    .where('role_id', '=', 1)
    .execute();
});
*/
//# sourceMappingURL=scheduler.js.map