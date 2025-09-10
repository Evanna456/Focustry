"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
require("dotenv/config");
let router = (0, express_1.default)();
const auth_routes_1 = __importDefault(require("./routes/auth_routes"));
const authenticated_routes_1 = __importDefault(require("./routes/authenticated_routes"));
const physician_routes_1 = __importDefault(require("./routes/physician_routes"));
const admin_routes_1 = __importDefault(require("./routes/admin_routes"));
const express_rate_limit_1 = require("./app/rate_limit/express_rate_limit");
const physician_middleware_1 = require("./middleware/physician_middleware");
const auth_middleware_1 = require("./middleware/auth_middleware");
const authenticated_middleware_1 = require("./middleware/authenticated_middleware");
const admin_middleware_1 = require("./middleware/admin_middleware");
router.use('/auth', (0, cors_1.default)(), (0, express_rate_limit_1.throttle)(5, 5), express_1.default.json(), auth_middleware_1.authMiddleware, auth_routes_1.default);
router.use('/authenticated', (0, cors_1.default)(), (0, express_rate_limit_1.throttle)(1, 60), express_1.default.json(), authenticated_middleware_1.authenticatedMiddleware, authenticated_routes_1.default);
router.use('/med', (0, cors_1.default)(), (0, express_rate_limit_1.throttle)(1, 60), express_1.default.json(), physician_middleware_1.physicianMiddleware, physician_routes_1.default);
router.use('/admin', (0, cors_1.default)(), (0, express_rate_limit_1.throttle)(1, 60), express_1.default.json(), admin_middleware_1.adminMiddleware, admin_routes_1.default);
router.use(function (req, res) {
    res.status(404).json({ message: 'Resource Not Found' });
});
router.use(function (err, req, res, next) {
    if (err) {
        res.status(500).json({ message: 'Something broke!' });
    }
    next();
});
router.listen(process.env.APP_PORT, () => {
    console.log(`App listening on port ${process.env.APP_PORT}`);
});
//# sourceMappingURL=main.js.map