import Joi from "joi";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { sendOtp } from "../services/otpService.js";
import { generateToken, generateRefreshToken } from "../utils/token.js";
import jwt from "jsonwebtoken";

// Validation schemas
const registerSchema = Joi.object({
  phone: Joi.string().min(6).required(),
  password: Joi.string().min(4).required(),
  name: Joi.string().allow("", null),
});

const loginSchema = Joi.object({
  phone: Joi.string().required(),
  password: Joi.string().required(),
});

// OTP generator
const generateOtpCode = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// REGISTER
export const register = async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });

    const { phone, password, name } = value;

    if (await User.findOne({ phone })) {
      return res.status(400).json({ error: "User already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const otp = generateOtpCode();
    const otpExpires = new Date(
      Date.now() + parseInt(process.env.OTP_EXPIRE_MIN || 5) * 60000
    );

    const user = new User({
      phone,
      passwordHash,
      name,
      otp,
      otpExpires,
      isVerified: false,
    });
    await user.save();

    await sendOtp(phone, otp);

    res.status(201).json({ message: "Registered. OTP sent." });
  } catch (err) {
    next(err);
  }
};

// VERIFY OTP
export const verifyOtp = async (req, res, next) => {
  try {
    const { phone, otp } = req.body;
    const user = await User.findOne({ phone });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ error: "Invalid/expired OTP" });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    res.json({ message: "Account verified. Please login now." });
  } catch (err) {
    next(err);
  }
};


// RESEND OTP
export const resendOtp = async (req, res, next) => {
  try {
    const { phone } = req.body;
    const user = await User.findOne({ phone });

    if (!user) return res.status(404).json({ error: "User not found" });
    if (user.isVerified)
      return res.status(400).json({ error: "User already verified" });

    // Generate new OTP
    const otp = generateOtpCode();
    const otpExpires = new Date(Date.now() + (parseInt(process.env.OTP_EXPIRE_MIN || 5) * 60000));

    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    await sendOtp(phone, otp); // send via SMS/email

    res.json({ message: "OTP resent successfully" });
  } catch (err) {
    next(err);
  }
};



// LOGIN
export const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });

    const { phone, password } = value;
    const user = await User.findOne({ phone });
    if (!user) return res.status(404).json({ error: "User not found" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(400).json({ error: "Invalid credentials" });

    // ❌ Block if not verified
    if (!user.isVerified) {
      return res
        .status(403)
        .json({ error: "You are not registered. Please register first." });
    }

    // ✅ Verified user
    const accessToken = generateToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());
    user.refreshToken = refreshToken;
    await user.save();

    res.json({ accessToken, refreshToken });
  } catch (err) {
    next(err);
  }
};

// REFRESH TOKEN
export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ error: "No refresh token" });

    let payload;
    try {
      payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch {
      return res.status(403).json({ error: "Invalid refresh token" });
    }

    const user = await User.findById(payload.id);
    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ error: "Invalid refresh token" });
    }

    const accessToken = generateToken(user._id.toString());
    res.json({ accessToken });
  } catch (err) {
    next(err);
  }
};
