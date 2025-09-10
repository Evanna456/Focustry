"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
let router = express_1.default.Router();
const auth_controller_1 = __importDefault(require("../controllers/auth_controller"));
/** V1 */
router.post('/v1/signin', new auth_controller_1.default().signInV1);
router.post('/v1/signup', new auth_controller_1.default().signUpV1);
router.post('/v1/reset-password', new auth_controller_1.default().resetPasswordV1);
/** V2 */
exports.default = router;
//# sourceMappingURL=auth_routes.js.map