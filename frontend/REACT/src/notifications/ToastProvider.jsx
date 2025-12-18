import express from "express";
import { register, verifyOtp, login, refreshToken } from "../controllers/authController.js";
import rateLimiter from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/register", rateLimiter, register);
router.post("/verify-otp", rateLimiter, verifyOtp);
router.post("/login", rateLimiter, login);
router.post("/refresh-token", refreshToken);

export default router;
