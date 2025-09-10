import { rateLimit } from 'express-rate-limit';

const handleRateLimitExceeded = (req: any, res: any, next) => {
  // You can perform various actions here, such as:
  // - Logging the event to a file or a monitoring system
  // - Sending a custom error response to the client
  // - Triggering an alert
  // - Blocking the IP address temporarily
  return res.status(429).json({ message: 'Too many requests. Please try again later.' });
};

/**
 * @description Throttles API request
 * @param minute The time in minutes before the request amount limit resets.
 * @param requestAmount The number of allowed request per time alloted (in minutes).
 *
 * @example
 * //throttle only allows 5 request every 5 minutes.
 * router.use('/auth', cors(), throttle(5, 5), express.json(), authMiddleware, authRoutes);
 *
 **/

export function throttle(minute: number, requestAmount: number) {
  let limiter = rateLimit({
    windowMs: minute * 60 * 1000,
    limit: requestAmount,
    handler: handleRateLimitExceeded,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: function (req, res) {
      let ipAddress: string = '' + req.headers['cf-connecting-ip'];
      if (ipAddress == null) {
        ipAddress = req.ip;
      }
      return ipAddress;
    },
  });
  return limiter;
}
