
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthContextData } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
const navigate = useNavigate()

  const [role, setRole] = useState("listener");

  const {registerUser} = useContext(AuthContextData)

  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm();

  const submitHandler = (data) => {
    const response = registerUser(data)
    
    if (!response.success) {
      alert(response.message)
      return
    }    
    navigate('/Login')
  };

  return (
    <div className="min-h-screen w-full bg-[#101010] text-white flex flex-col items-center justify-center px-4 py-5 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[450px] h-[450px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[450px] h-[450px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[540px]">

        {/* Heading */}
        <div className="text-center mb-7">
          <h1 className="text-2xl font-bold text-purple-300 mb-1">
            MusicHub
          </h1>

          <p className="text-gray-300 text-base sm:text-lg">
            Join the sound revolution.
          </p>
        </div>

        {/* Register Form */}
        <form
          onSubmit={handleSubmit(submitHandler)}
          className="bg-[#1c1c1c]/95 border border-[#2b2b2b] rounded-xl p-5 sm:p-7 md:p-8 shadow-2xl"
        >

          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-5">

            {/* Listener Button */}
            <button
              type="button"
              onClick={() => setRole("listener")}
              className={`h-[90px] sm:h-[105px] rounded-xl active:scale-95 border flex flex-col items-center justify-center gap-2 transition ${
                role === "listener"
                  ? "border-purple-500 bg-[#292333] shadow-[0_0_25px_rgba(147,51,234,0.15)]"
                  : "border-[#51465c] bg-transparent hover:border-purple-500"
              }`}
            >
              <svg
                className={`w-6 h-6 ${
                  role === "listener" ? "text-purple-300" : "text-gray-300"
                }`}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 3v12.26A3.5 3.5 0 1 1 10 12V7h8V3h-6z" />
              </svg>

              <span className="text-xs sm:text-sm tracking-[2px] font-medium">
                LISTENER
              </span>
            </button>

            {/* Artist Button */}
            <button
              type="button"
              onClick={() => setRole("artist")}
              className={`h-[90px] sm:h-[105px] rounded-xl active:scale-95 border flex flex-col items-center justify-center gap-2 transition ${
                role === "artist"
                  ? "border-purple-500 bg-[#292333] shadow-[0_0_25px_rgba(147,51,234,0.15)]"
                  : "border-[#51465c] bg-transparent hover:border-purple-500"
              }`}
            >
              <svg
                className={`w-6 h-6 ${
                  role === "artist" ? "text-purple-300" : "text-gray-300"
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="9" y="2" width="6" height="13" rx="3" />
                <path d="M5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8" />
              </svg>

              <span className={`text-xs sm:text-sm tracking-[2px] font-medium ${
                role === "artist" ? "text-white" : "text-gray-300"
              }`}>
                ARTIST
              </span>
            </button>

          </div>

          <input {...register('role')} value={role} type="hidden" />

          {/* Input Fields */}
          <div className="space-y-3">

            {/* Full Name */}
            <div className="relative">
              <svg
                className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
              </svg>

              <input
                type="text"
                placeholder="Full Name"
                {...register("fullName", {
                  required: "Full name is required",
                })}
                className="w-full h-[48px] bg-[#0e0e0e] border border-[#554b5e] rounded-full pl-14 pr-5 text-white placeholder:text-gray-600 outline-none focus:border-purple-500 transition"
              />
            </div>

            {errors.fullName && (
              <p className="text-red-400 text-xs ml-4">
                {errors.fullName.message}
              </p>
            )}

            {/* Username */}
            <div className="relative">
              <svg
                className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="3" />
                <path d="M15 12v2a2 2 0 0 0 4 0v-2" />
              </svg>

              <input
                type="text"
                placeholder="Username"
                {...register("username", {
                  required: "Username is required",
                })}
                className="w-full h-[48px] bg-[#0e0e0e] border border-[#554b5e] rounded-full pl-14 pr-5 text-white placeholder:text-gray-600 outline-none focus:border-purple-500 transition"
              />
            </div>

            {errors.username && (
              <p className="text-red-400 text-xs ml-4">
                {errors.username.message}
              </p>
            )}

            {/* Email */}
            <div className="relative">
              <svg
                className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>

              <input
                type="email"
                placeholder="Email Address"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Enter a valid email",
                  },
                })}
                className="w-full h-[48px] bg-[#0e0e0e] border border-[#554b5e] rounded-full pl-14 pr-5 text-white placeholder:text-gray-600 outline-none focus:border-purple-500 transition"
              />
            </div>

            {errors.email && (
              <p className="text-red-400 text-xs ml-4">
                {errors.email.message}
              </p>
            )}

            {/* Password */}
            <div className="relative">
              <svg
                className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" />
              </svg>

              <input
                type="password"
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="w-full h-[48px] bg-[#0e0e0e] border border-[#554b5e] rounded-full pl-14 pr-5 text-white placeholder:text-gray-600 outline-none focus:border-purple-500 transition"
              />
            </div>

            {errors.password && (
              <p className="text-red-400 text-xs ml-4">
                {errors.password.message}
              </p>
            )}

          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start gap-2 mt-5 mb-6 px-1">
            <input
              type="checkbox"
              {...register("terms", {
                required: "Please accept the terms and conditions",
              })}
              className="mt-0.5 w-[17px] h-[17px] shrink-0 accent-purple-500 cursor-pointer"
            />

            <p className="text-xs sm:text-sm font-mono tracking-wide text-gray-300 leading-5">
              I agree to the{" "}
              <span className="text-purple-300">Terms of Service</span> and{" "}
              <span className="text-purple-300">Privacy Policy.</span>
            </p>
          </div>

          {errors.terms && (
            <p className="text-red-400 text-xs mb-4">
              {errors.terms.message}
            </p>
          )}

          {/* Register Button */}
          <button
            type="submit"
            className="w-full h-[56px] rounded-full bg-gradient-to-r from-[#c9a9ff] to-[#7135d9] text-[#25064f] font-bold text-lg shadow-[0_8px_20px_rgba(147,51,234,0.2)] hover:brightness-110 active:scale-[0.98] transition flex items-center justify-center gap-3"
          >
            Register

            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </button>

          {/* Login Link */}
          <p className="text-center text-gray-300 mt-5 text-sm sm:text-base">
            Already have an account?{" "}
            <span onClick={() => navigate("/Login")}
            className="text-purple-300 font-bold ml-2 cursor-pointer hover:text-purple-200 transition">
              Login
            </span>
          </p>

        </form>

        {/* Footer Icons */}
        <div className="flex items-center justify-center gap-8 mt-7 text-[#45414a]">

          {/* Speaker */}
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <circle cx="12" cy="9" r="2" />
            <circle cx="12" cy="16" r="3" />
          </svg>

          {/* Headphones */}
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
            <path d="M3 14h4v7H5a2 2 0 0 1-2-2v-5zm18 0h-4v7h2a2 2 0 0 0 2-2v-5z" />
          </svg>

          {/* Radio */}
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <rect x="2" y="7" width="20" height="15" rx="2" />
            <path d="M2 11h20M7 4l12-3" />
            <circle cx="7" cy="16" r="2" />
            <path d="M13 15h5m-5 3h5" />
          </svg>

        </div>
      </div>
    </div>
  );
};

export default Register;
