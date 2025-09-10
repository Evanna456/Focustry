import express from 'express';
import cors from 'cors';
import 'dotenv/config';
let router = express();
import authRoutes from './routes/auth_routes';
import authenticatedRoutes from './routes/authenticated_routes';
import adminRoutes from './routes/admin_routes';
import { throttle } from './app/rate_limit/express_rate_limit';
import { authMiddleware } from './middleware/auth_middleware';
import { authenticatedMiddleware } from './middleware/authenticated_middleware';
import { adminMiddleware } from './middleware/admin_middleware';

router.use('/auth', cors(), throttle(5, 5), express.json(), authMiddleware, authRoutes);
router.use(
  '/authenticated',
  cors(),
  throttle(1, 60),
  express.json(),
  authenticatedMiddleware,
  authenticatedRoutes
);
router.use('/admin', cors(), throttle(1, 60), express.json(), adminMiddleware, adminRoutes);

router.use(function (req: any, res: any) {
  res.status(404).json({ message: 'Resource Not Found' });
});

router.use(function (err: any, req: any, res: any, next: any) {
  if (err) {
    res.status(500).json({ message: 'Something broke!' });
  }
  next();
});

router.listen(process.env.APP_PORT, () => {
  console.log(`App listening on port ${process.env.APP_PORT}`);
});
