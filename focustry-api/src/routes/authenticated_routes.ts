import express from 'express';
let router = express.Router();
import AuthController from '../controllers/auth_controller';

/** V1 */
router.get('/v1/refresh/session', new AuthController().refreshSessionV1);
router.get('/v1/signout', new AuthController().signOutV1);

/** V2 */

export default router;
