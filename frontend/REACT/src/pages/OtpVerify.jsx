// src/pages/OtpVerify.jsx
import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import { toast } from "react-toastify";

export default function OtpVerify() {
  const loc = useLocation();
  const phoneFromState = loc.state?.phone || "";
  const [phone, setPhone] = useState(phoneFromState);
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const navigate = useNavigate();
  const otpRefs = useRef([]);

  useEffect(() => {
    if (!phone) navigate("/login");
  }, [phone, navigate]);

  const handleChange = (value, index) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) otpRefs.current[index + 1]?.focus();
      if (!value && index > 0) otpRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pastedData = e.clipboardData.getData("Text").slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const newOtp = pastedData.split("");
      setOtp([...newOtp, ...new Array(6 - newOtp.length).fill("")]);
      otpRefs.current[Math.min(newOtp.length, 5)]?.focus();
    }
    e.preventDefault();
  };

  const submit = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6 || otp.includes("")) {
      toast.error("Enter all 6 digits of OTP");
      return;
    }

    try {
      await api.post("/auth/verify-otp", { phone, otp: code });

      toast.success("OTP verified! Please login now.");

      // ✅ Redirect to login page instead of logging in automatically
      navigate("/login", { state: { phone } });
    } catch (err) {
      toast.error(err.response?.data?.error || err.message);
    }
  };

  const resend = async () => {
    try {
      if (!phone) return;
      await api.post("/auth/register", { phone, password: "temp" });
      toast.success("OTP resent");
    } catch (err) {
      toast.error(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-blue-400 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Verify Your Account</h2>
        <p className="text-gray-500 text-sm mb-6">
          We sent a 6-digit code to <span className="font-semibold">{phone}</span>
          <br /> Enter it below to confirm your account
        </p>

        <div className="flex justify-center space-x-3 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (otpRefs.current[index] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onPaste={handlePaste}
              className="w-12 h-12 text-center text-lg font-semibold border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          ))}
        </div>

        <button
          onClick={submit}
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold shadow-md hover:bg-purple-700 transition"
        >
          VERIFY
        </button>

        <p className="text-sm text-gray-500 mt-4">
          Didn’t receive a code?{" "}
          <span
            onClick={resend}
            className="text-purple-600 font-semibold cursor-pointer hover:underline"
          >
            RESEND
          </span>
        </p>
      </div>
    </div>
  );
}
