import { Mail, Lock, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
export default function Login() {
  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center px-4 text-white">

      {/* LOGIN CARD */}

      <div className="w-full max-w-md border border-slate-800 rounded-2xl p-8 bg-[#020617]">

        {/* EMAIL */}

        <div className="mb-6">
          <label className="text-sm text-gray-400">
            Email
          </label>

          <div className="relative mt-2">
            <Mail size={18} className="absolute left-4 top-3.5 text-gray-500" />

            <input
              type="email"
              placeholder="you@example.com"
              className="w-full bg-[#020617] border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>


        {/* PASSWORD */}

        <div className="mb-6">
          <label className="text-sm text-gray-400">
            Password
          </label>

          <div className="relative mt-2">
            <Lock size={18} className="absolute left-4 top-3.5 text-gray-500" />

            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-[#020617] border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>


        {/* LOGIN BUTTON */}

        <button
          className="w-full bg-gradient-to-r from-indigo-500 to-indigo-600
          hover:from-indigo-600 hover:to-indigo-700
          py-3 rounded-xl font-medium transition"
        >
          Log in
        </button>


        {/* DIVIDER */}

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-slate-800"></div>

          <span className="text-gray-500 text-sm">
            or
          </span>

          <div className="flex-1 h-px bg-slate-800"></div>
        </div>


        {/* WALLET LOGIN */}

        <button
          className="w-full flex items-center justify-center gap-3
          border border-slate-800 rounded-xl py-3
          hover:border-indigo-500 transition"
        >
          <Wallet size={18} />
          Continue with Wallet
        </button>

      </div>


      {/* SIGNUP TEXT (OUTSIDE CARD) */}

      <p className="text-gray-400 text-sm mt-6">
      Don't have an account?
          <Link
          to="/get-started"
          className="text-indigo-500 ml-1 hover:underline">
          Sign up
        </Link>
      </p>

    </div>
  );
}