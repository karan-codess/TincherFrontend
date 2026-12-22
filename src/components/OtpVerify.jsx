
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const OtpVerify = () => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleVerifyOtp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/auth/verify-otp",
        { otp },
        { withCredentials: true },
      );

      navigate("/reset-password");
    } catch (error) {
      setError(
    error.response?.data?.message ||
    "Something went wrong"
  );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          Verify OTP
        </h1>

        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            handleVerifyOtp();
          }}
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Enter OTP
            </label>

            <input
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 4));
                setError("");
              }}
              placeholder="Enter 6-digit OTP"
              maxLength={4}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-center text-lg tracking-[0.5em] outline-none focus:border-[#e2b018] focus:ring-2 focus:ring-[#e2b018]/30"
            />
          </div>

          {error && (
            <p className="text-sm text-red-700">{error}</p>
          )}

          <button
            type="submit"
            disabled={otp.length !== 4}
            className="w-full rounded-lg bg-[#e2b018] py-3 font-semibold text-gray-900 transition hover:bg-[#c99c10] disabled:opacity-60"
          >
            Verify OTP
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Remember your password?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#b58900] hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default OtpVerify;
