import express from 'express';
let router = express.Router();
import AuthController from '../controllers/auth_controller';

/** V1 */

router.post('/v1/signin', new AuthController().signInV1);
router.post('/v1/signup', new AuthController().signUpV1);
router.post('/v1/reset-password', new AuthController().resetPasswordV1);

/** V2 */

export default router;
