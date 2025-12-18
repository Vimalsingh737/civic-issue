import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String },
  phone: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true },
  otp: { type: String },
  otpExpires: { type: Date },
  resetCode: { type: String },
  resetCodeExpires: { type: Date },
  refreshToken: { type: String },
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("User", userSchema);

