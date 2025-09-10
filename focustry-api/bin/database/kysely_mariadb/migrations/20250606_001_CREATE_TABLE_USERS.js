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
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
function up(db) {
    return __awaiter(this, void 0, void 0, function* () {
        yield db.schema
            .createTable('users')
            .addColumn('id', 'serial', (col) => col.primaryKey())
            .addColumn('role', 'varchar(20)')
            .addColumn('role_id', 'integer')
            .addColumn('firstname', 'varchar(255)')
            .addColumn('lastname', 'varchar(255)')
            .addColumn('email', 'varchar(255)')
            .addColumn('username', 'varchar(255)')
            .addColumn('password', 'varchar(255)')
            .addColumn('mobile_token', 'varchar(255)')
            .addColumn('mobile_token_expiry', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .addColumn('mfa_enabled', 'boolean')
            .addColumn('mfa_token', 'varchar(255)')
            .addColumn('mfa_token_expiry', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .addColumn('rem_token', 'varchar(255)')
            .addColumn('rem_token_expiry', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .addColumn('account_expiry', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .addColumn('last_login', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .execute();
    });
}
function down(db) {
    return __awaiter(this, void 0, void 0, function* () {
        yield db.schema.dropTable('users').execute();
    });
}
//# sourceMappingURL=20250606_001_CREATE_TABLE_USERS.js.map