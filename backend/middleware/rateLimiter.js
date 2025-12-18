import { RateLimiterMemory } from "rate-limiter-flexible";

const rl = new RateLimiterMemory({
  points: parseInt(process.env.RATE_LIMIT_MAX || "5"),
  duration: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "60") / 1000
});

export default (req, res, next) => {
  rl.consume(req.ip)
    .then(() => next())
    .catch(() => res.status(429).json({ error: "Too many requests, try later." }));
};

