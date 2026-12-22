import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [email, setEmail] = useState("vk@gmail.com");
  const [password, setPassword] = useState("Karan@123");
  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [error, setError] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  //   console.log(email);
  //   console.log(password);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/auth/login",
        { email, password },
        { withCredentials: true },
      );
      //   console.log(res)
      dispatch(addUser(res.data.user));
      navigate("/");
    } catch (error) {
      setError(error.response.data);
      // console.error(error);
    }
  };

  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/auth/signup",
        { fName, lName, email, password },
        { withCredentials: true },
      );
      console.log(res);
      dispatch(addUser(res.data.user));
      navigate("/profile");
    } catch (error) {
      setError(error?.response?.data);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        {/* Heading */}
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          {isLoginForm ? "Login" : "SignUp"}
        </h1>

        {/* Login Form */}
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            isLoginForm ? handleLogin() : handleSignUp();
          }}
        >
          {!isLoginForm && (
            <>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  First Name
                </label>
                <input
                  type="text"
                  onChange={(e) => setFName(e.target.value)}
                  value={fName}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e2b018] focus:ring-2 focus:ring-[#e2b018]/30"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Last Name
                </label>
                <input
                  type="text"
                  onChange={(e) => setLName(e.target.value)}
                  value={lName}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e2b018] focus:ring-2 focus:ring-[#e2b018]/30"
                />
              </div>
            </>
          )}
          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e2b018] focus:ring-2 focus:ring-[#e2b018]/30"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e2b018] focus:ring-2 focus:ring-[#e2b018]/30"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <Link
              to="/user-verify"
              className="text-sm text-gray-600 hover:text-[#b58900]"
            >
              Forgot Password?
            </Link>
          </div>
          <p className="text-red-700">{error}</p>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-[#e2b018] py-3 font-semibold text-gray-900 transition hover:bg-[#c99c10]"
          >
            {isLoginForm ? "Login" : "SignUp"}
          </button>
        </form>

        {/* Register Link */}
        <p
          className="mt-6 text-center text-sm text-gray-600"
          onClick={() => setIsLoginForm(!isLoginForm)}
        >
          {isLoginForm
            ? "Don't have an account? SignUp"
            : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
};

export default Login;
