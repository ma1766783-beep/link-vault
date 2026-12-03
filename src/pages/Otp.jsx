import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Otp() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    console.log({ password, confirmPassword });
    navigate("/login");
  }

  function EyeIcon({ open }) {
    return open ? (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ) : (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }

  return (
    <div>
      <div className="text-center mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 bg-blue-950/60 border border-blue-800/40 rounded-full px-3 py-1 mb-3">
          <svg className="w-3.5 h-3.5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>Security Verification</span>
        </p>
        <h1 className="text-2xl font-bold text-white mb-2">Reset Your Password</h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Enter your 6-digit OTP code and choose a new secure password for your vault.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-xl bg-[#162238] border border-slate-700/80 px-3.5 py-2.5 mb-5 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span>alex@example.com</span>
        </div>
        <span className="text-emerald-400 font-medium">✓ Verified</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
            NEW PASSWORD
          </label>
          <div className="relative">
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-xl bg-[#162238] border border-slate-700/80 pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-white cursor-pointer"
            >
              <EyeIcon open={showPass} />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
            CONFIRM NEW PASSWORD
          </label>
          <div className="relative">
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <input
              type={showConfirm ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your new password"
              className="w-full rounded-xl bg-[#162238] border border-slate-700/80 pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-white cursor-pointer"
            >
              <EyeIcon open={showConfirm} />
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-semibold py-2.5 text-sm transition cursor-pointer"
        >
          Reset Password
        </button>
      </form>

      <div className="mt-6 text-center text-xs text-slate-400">
        Remember your password?{" "}
        <Link to="/login" className="text-white hover:underline font-medium">
          Sign in
        </Link>
      </div>
    </div>
  );
}

export default Otp;