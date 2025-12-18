import jwt from "jsonwebtoken";

export const generateToken = (id) => 
  jwt.sign({ id }, process.env.JWT_ACCESS_SECRET, { expiresIn: "15m" });

export const generateRefreshToken = (id) =>
  jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
