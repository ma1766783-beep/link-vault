import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-[#070b14] text-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-[#0e1626] border border-slate-800/70 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;