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
const database_1 = require("../database/kysely_mariadb/database");
const v4_1 = require("zod/v4");
const dayjs_1 = __importDefault(require("dayjs"));
class PatientController extends controller_1.default {
    getPatientsV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const patients = yield database_1.db
                .selectFrom('patients')
                .selectAll()
                .where('user_id', '=', parseInt(req.user_id))
                .execute();
            return res.status(200).json(patients);
        });
    }
    addPatientV1(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const patientValidation = v4_1.z.object({
                firstname: v4_1.z.string(),
                middlename: v4_1.z.string(),
                lastname: v4_1.z.string(),
                birthday: v4_1.z.coerce.date(),
                address: v4_1.z.string(),
                contact_no: v4_1.z.string(),
            });
            const data = {
                firstname: (0, string_1.htmlSpecialChars)(req.body.firstname),
                middlename: (0, string_1.htmlSpecialChars)(req.body.middlename),
                lastname: (0, string_1.htmlSpecialChars)(req.body.lastname),
                birthday: (0, dayjs_1.default)(req.body.birthday, 'YYYY-MM-DD'),
                address: (0, string_1.htmlSpecialChars)(req.body.address),
                contact_no: (0, string_1.htmlSpecialChars)(req.body.contact_no),
            };
            const result = patientValidation.safeParse(data);
            if (!result.success) {
                return res.status(400).json(result.error[0]);
            }
            const patientNumber = yield database_1.db
                .selectFrom('patients')
                .select(database_1.db.fn.countAll().as('count'))
                .where('firstname', '=', result.data.firstname)
                .where('middlename', '=', result.data.middlename)
                .where('lastname', '=', result.data.lastname)
                .execute();
            if (patientNumber[0].count > 0) {
                return res.status(400).json('Patient already exist');
            }
            else if (patientNumber[0].count == 0) {
                yield database_1.db
                    .insertInto('patients')
                    .values({
                    user_id: req.user_id,
                    firstname: result.data.firstname,
                    middlename: result.data.middlename,
                    lastname: result.data.lastname,
                    birthday: result.data.birthday,
                    address: result.data.address,
                    contact_no: result.data.contact_no,
                })
                    .execute();
                return res.status(200).json({ message: 'Success' });
            }
        });
    }
}
exports.default = PatientController;
//# sourceMappingURL=patient_controller.js.map