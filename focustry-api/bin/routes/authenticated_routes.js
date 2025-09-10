"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
let router = express_1.default.Router();
const auth_controller_1 = __importDefault(require("../controllers/auth_controller"));
/** V1 */
router.get('/v1/refresh/session', new auth_controller_1.default().refreshSessionV1);
router.get('/v1/signout', new auth_controller_1.default().signOutV1);
/** V2 */
exports.default = router;
//# sourceMappingURL=authenticated_routes.js.map