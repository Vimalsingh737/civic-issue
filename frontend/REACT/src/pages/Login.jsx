import React, { useState, useContext } from "react";
import api from "../utils/api";
import InputField from "../components/InputField";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    if (!phone || !password) {
      toast.error("Please enter both phone and password");
      return;
    }

    try {
      const res = await api.post("/auth/login", { phone, password });
      if (res?.data?.accessToken) {
        login(res.data.accessToken, res.data.refreshToken);
        toast.success("Logged in");
        navigate("/dashboard");
      } else {
        toast.info(res?.data?.message || "Check SMS for OTP");
        navigate("/otp-verify", { state: { phone } });
      }
    } catch (err) {
      if (err.response?.status === 403) {
        toast.info(err.response?.data?.message || "OTP sent, verify");
        navigate("/otp-verify", { state: { phone } });
      } else {
        toast.error(err.response?.data?.error || err.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-lg flex overflow-hidden">
        {/* Left Panel */}
        <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-green-700 to-green-400 text-white p-10 w-1/2">
          <div className="text-4xl font-bold mb-4">blueflame</div>
          <h2 className="text-2xl font-semibold mb-2">Welcome Back!</h2>
          <p className="text-center text-sm text-green-100">
            To stay connected with us, please login with your personal info
          </p>
        </div>

        {/* Right Panel */}
        <div className="flex-1 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-green-700 mb-6">Welcome</h2>
          <p className="text-gray-600 mb-6">Login to your account to continue</p>

          <form onSubmit={submit} className="space-y-4">
            <InputField
              label="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="flex justify-between items-center text-sm text-gray-600">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-green-600 hover:underline"
              >
                Forgot your password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white font-semibold py-3 rounded-md shadow-md hover:bg-green-700 transition"
            >
              LOG IN
            </button>
          </form>

          <p className="text-center text-gray-600 mt-6">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-green-600 font-semibold cursor-pointer hover:underline"
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
