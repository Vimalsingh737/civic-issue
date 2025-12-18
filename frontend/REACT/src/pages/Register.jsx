import React, { useState } from "react";
import api from "../utils/api";
import InputField from "../components/InputField";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    if (!phone || !password || !name) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await api.post("/auth/register", { phone, password, name });
      toast.success("Registered. OTP sent.");
      navigate("/otp-verify", { state: { phone } });
    } catch (err) {
      toast.error(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* Left side image */}
        <div
          className="hidden md:flex flex-col items-center justify-center text-center p-10 text-white bg-cover bg-center"
          style={{
            backgroundImage: "url('https://www.shutterstock.com/image-vector/concept-carbon-credit-icons-tradable-260nw-2383626815.jpg')",
          }}
        >
          <div className="bg-black bg-opacity-40 p-6 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">WELCOME</h2>
            <p className="mb-6">PORTAL FOR RESOLVING ENVIRONMENTAL ISSUES</p>
            <button className="bg-green-500 text-white font-semibold px-6 py-2 rounded-full shadow hover:bg-green-600 transition">
              About Us
            </button>
          </div>
        </div>

        {/* Right side form */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Register Here
          </h2>
          <form onSubmit={submit} className="space-y-4">
            <InputField
              placeholder="Enter your name"
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <InputField
              placeholder="Enter your number"
              label="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <InputField
              placeholder="Password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-full shadow transition"
              >
                Register
              </button>
            </div>
          </form>

          <p className="text-center text-gray-600 mt-6">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-green-500 font-semibold cursor-pointer hover:underline"
            >
              Log in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
