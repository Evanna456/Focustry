"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
const path = __importStar(require("path"));
const fs_1 = require("fs");
const database_1 = require("./database");
const kysely_1 = require("kysely");
require("dotenv/config");
function migrateToLatest() {
    return __awaiter(this, void 0, void 0, function* () {
        const migrator = new kysely_1.Migrator({
            db: database_1.db,
            provider: new kysely_1.FileMigrationProvider({
                fs: fs_1.promises,
                path,
                // This needs to be an absolute path.
                migrationFolder: path.join(__dirname, './migrations'),
            }),
        });
        const { error, results } = yield migrator.migrateToLatest();
        results === null || results === void 0 ? void 0 : results.forEach((it) => {
            if (it.status === 'Success') {
                console.log(`migration "${it.migrationName}" was executed successfully`);
            }
            else if (it.status === 'Error') {
                console.error(`failed to execute migration "${it.migrationName}"`);
            }
        });
        if (error) {
            console.error('failed to migrate');
            console.error(error);
            process.exit(1);
        }
        yield database_1.db.destroy();
    });
}
migrateToLatest();
//# sourceMappingURL=migrator.js.map