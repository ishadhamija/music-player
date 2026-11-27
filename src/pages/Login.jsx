import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContextData } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { loginUser } = useContext(AuthContextData);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const response = loginUser(email, password);

    if (response.success) {
      navigate("/");
    } else {
      setError(response.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#101010] text-white flex flex-col items-center justify-center px-4 py-8 sm:px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-purple-900/20 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-purple-900/20 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[480px]">
        {/* Heading */}
        <div className="text-center mb-7 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-purple-300 mb-1">
            MusicHub
          </h1>

          <p className="text-gray-300 text-sm sm:text-lg">
            Welcome back to the sound.
          </p>
        </div>

        {/* Login Card */}
        <div className="w-full bg-[#1c1c1c]/95 border border-[#2b2b2b] rounded-xl p-5 sm:p-7 md:p-9 shadow-2xl">
          {/* Card Heading */}
          <div className="text-center mb-7 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Login to your account
            </h2>

            <p className="text-gray-400 text-xs sm:text-sm mt-2">
              Enter your details to continue listening.
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="text-xs sm:text-sm text-gray-300 ml-4 mb-2 block">
                Email Address
              </label>

              <div className="relative">
                <svg
                  className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300"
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
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-[48px] sm:h-[52px] bg-[#0e0e0e] border border-[#554b5e] rounded-full pl-12 sm:pl-14 pr-4 sm:pr-5 text-sm sm:text-base text-white placeholder:text-gray-600 outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs sm:text-sm text-gray-300 ml-4 mb-2 block">
                Password
              </label>

              <div className="relative">
                <svg
                  className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300"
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
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-[48px] sm:h-[52px] bg-[#0e0e0e] border border-[#554b5e] rounded-full pl-12 sm:pl-14 pr-4 sm:pr-5 text-sm sm:text-base text-white placeholder:text-gray-600 outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            {/* Login Button */}
            <button
              onClick={handleLogin}
              type="button"
              className="w-full h-[50px] sm:h-[56px] rounded-full bg-gradient-to-r from-[#c9a9ff] to-[#7135d9] text-[#25064f] font-bold text-base sm:text-lg shadow-[0_8px_20px_rgba(147,51,234,0.2)] hover:brightness-110 active:scale-[0.98] transition flex items-center justify-center gap-3 mt-7"
            >
              Login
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
          </form>

          {/* Register Link */}
          <p className="text-center text-gray-300 mt-6 text-xs sm:text-sm md:text-base">
            Don't have an account?{" "}
            <span onClick={() => navigate('/register')}
            className="text-purple-300 font-bold ml-1 cursor-pointer hover:text-purple-200 transition">
              Register
            </span>
          </p>
        </div>

        {/* Footer Icons */}
        <div className="flex items-center justify-center gap-7 sm:gap-8 mt-7 text-[#45414a]">
          {/* Speaker */}
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7"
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
            className="w-6 h-6 sm:w-7 sm:h-7"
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
            className="w-6 h-6 sm:w-7 sm:h-7"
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

export default Login;
