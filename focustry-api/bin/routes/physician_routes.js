"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
let router = express_1.default.Router();
const patient_controller_1 = __importDefault(require("../controllers/patient_controller"));
/** V1 */
router.get('/v1/patients/get', new patient_controller_1.default().getPatientsV1);
router.post('/v1/patient/add', new patient_controller_1.default().addPatientV1);
/** V2 */
exports.default = router;
//# sourceMappingURL=physician_routes.js.map