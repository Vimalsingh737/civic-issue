import express from "express";
import {
  register,
  verifyOtp,
  resendOtp,   // ✅ add this
  login,
  refresh,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);  // ✅ new route
router.post("/login", login);
router.post("/refresh", refresh);

export default router;
