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
            .createTable('patients')
            .addColumn('id', 'serial', (col) => col.primaryKey())
            .addColumn('user_id', 'bigint', (col) => col.unsigned())
            .addColumn('firstname', 'varchar(255)')
            .addColumn('middlename', 'varchar(255)')
            .addColumn('lastname', 'varchar(255)')
            .addColumn('birthday', 'date')
            .addColumn('address', 'varchar(255)')
            .addColumn('contact_no', 'varchar(255)')
            .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
            .addForeignKeyConstraint('fk_user_id', ['user_id'], 'users', ['id'])
            .execute();
    });
}
function down(db) {
    return __awaiter(this, void 0, void 0, function* () {
        yield db.schema.dropTable('patients').execute();
    });
}
//# sourceMappingURL=20250606_003_CREATE_TABLE_PATIENTS.js.map