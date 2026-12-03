import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ForgetPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    console.log({ email });
    navigate("/reset-password");
  }

  return (
    <div>
      <div className="text-center mb-6">
        <p className="inline-block text-xs font-medium text-blue-400 bg-blue-950/60 border border-blue-800/40 rounded-full px-3 py-1 mb-3">
          Password Recovery
        </p>
        <h1 className="text-2xl font-bold text-white mb-2">Reset your password</h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Forgot your password? Enter your email address and we will send you a 6-digit verification code to reset it.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
            REGISTERED EMAIL
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-xl bg-[#162238] border border-slate-700/80 pl-10 pr-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-semibold py-2.5 text-sm transition cursor-pointer"
        >
          Send Verification Code →
        </button>
      </form>

      <div className="mt-6 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
        >
          <span>← Back to Sign in</span>
        </Link>
      </div>
    </div>
  );
}

export default ForgetPassword;