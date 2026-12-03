import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ResetPassword() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const navigate = useNavigate();

  function handleChange(index, value) {
    const num = value.replace(/\D/g, "").slice(-1);
    const newCode = [...code];
    newCode[index] = num;
    setCode(newCode);

    if (num && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("OTP:", code.join(""));
    navigate("/otp");
  }

  return (
    <div>
      <div className="text-center mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 bg-blue-950/60 border border-blue-800/40 rounded-full px-3 py-1 mb-3">
          <svg className="w-3.5 h-3.5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>Identity Verification</span>
        </p>
        <h1 className="text-2xl font-bold text-white mb-2">Enter verification code</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          We sent a 6-digit confirmation code to your email. Enter it below to verify your identity.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-xl bg-[#162238] border border-slate-700/80 px-3.5 py-2.5 mb-5 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span>you@domain.com</span>
        </div>
        <Link to="/forget-password" className="text-blue-400 hover:underline font-medium">
          Change
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2">
            6-DIGIT SECURITY CODE
          </label>
          <div className="grid grid-cols-6 gap-2">
            {code.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                className="h-12 w-full rounded-xl bg-[#162238] border border-slate-700/80 text-center text-base font-semibold text-white focus:outline-none focus:border-blue-500"
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-semibold py-2.5 text-sm transition cursor-pointer"
        >
          Verify &amp; Continue →
        </button>
      </form>

      <div className="mt-5 text-center space-y-2.5 text-xs">
        <p className="text-slate-400">
          Didn&apos;t get a code?{" "}
          <button
            type="button"
            onClick={() => console.log("Resend")}
            className="text-blue-400 hover:underline font-medium cursor-pointer"
          >
            Resend
          </button>
        </p>

        <div>
          <Link to="/forget-password" className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>Back to Request Code</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;