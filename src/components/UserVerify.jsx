import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const UserVerify = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  //   const [message, setMessage] = useState("");
  //   const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/auth/send-otp",
        { email },
        { withCredentials: true },
      );

      navigate("/otp-verify");
    } catch (error) {
        setError(error.response.data);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          Forgot Password
        </h1>

        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            handleSendOtp();
          }}
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => {setEmail(e.target.value)
                setError("")
              }}
              placeholder="Enter your registered email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e2b018] focus:ring-2 focus:ring-[#e2b018]/30"
            />
          </div>

          {error && <p className="text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#e2b018] py-3 font-semibold text-gray-900 transition hover:bg-[#c99c10] disabled:opacity-60"
          >
            Send OTP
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

export default UserVerify;
