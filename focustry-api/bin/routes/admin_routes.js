"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
let router = express_1.default.Router();
const user_controller_1 = __importDefault(require("../controllers/user_controller"));
/** V1 */
router.get('/v1/users/get', new user_controller_1.default().getUsersV1);
router.post('/v1/toggle/account', new user_controller_1.default().toggleUserAccountV1);
router.post('/v1/generate-reset-token', new user_controller_1.default().generateResetTokenV1);
/** V2 */
exports.default = router;
//# sourceMappingURL=admin_routes.js.map