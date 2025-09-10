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
            .createTable('sessions')
            .addColumn('user_id', 'integer')
            .addColumn('role_id', 'integer')
            .addColumn('ip_address', 'varchar(255)')
            .addColumn('session_id', 'varchar(255)')
            .addColumn('session_token', 'varchar(255)')
            .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .addColumn('session_expiry', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .execute();
        yield (0, kysely_1.sql) `ALTER TABLE sessions ENGINE = MEMORY;`.execute(db);
        yield (0, kysely_1.sql) `CREATE OR REPLACE UNIQUE INDEX session_id ON sessions(session_id) USING HASH;`.execute(db);
    });
}
function down(db) {
    return __awaiter(this, void 0, void 0, function* () {
        yield db.schema.dropTable('sessions').execute();
    });
}
//# sourceMappingURL=20250606_002_CREATE_TABLE_SESSIONS.js.map