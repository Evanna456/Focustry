import express from 'express';
let router = express.Router();
import UserController from '../controllers/user_controller';

/** V1 */

router.get('/v1/users/get', new UserController().getUsersV1);
router.post('/v1/toggle/account', new UserController().toggleUserAccountV1);
router.post('/v1/generate-reset-token', new UserController().generateResetTokenV1);

/** V2 */

export default router;
