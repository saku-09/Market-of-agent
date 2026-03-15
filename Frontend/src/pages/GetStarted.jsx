import { ShoppingCart, Code2, User, Mail, Lock } from "lucide-react";
import { useState } from "react";

export default function GetStarted() {
  const [mode, setMode] = useState("buy");

  return (
    <div className="bg-[#020617] text-white flex flex-col min-h-screen">

      {/* CONTENT AREA */}

      <div className="flex-grow flex items-center justify-center px-4 py-24">

        <div className="w-full max-w-md border border-slate-800 rounded-2xl p-8 bg-[#020617]">

          {/* TITLE */}

          <p className="text-gray-300 mb-4">I want to</p>


          {/* OPTIONS */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

            <button
              onClick={() => setMode("buy")}
              className={`p-4 rounded-xl border text-left transition
              ${
                mode === "buy"
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-slate-800 hover:border-indigo-500"
              }`}
            >
              <ShoppingCart className="text-indigo-400 mb-2" size={20} />

              <p className="font-medium">Buy Agents</p>

              <p className="text-sm text-gray-400">
                Find & deploy AI
              </p>

            </button>


            <button
              onClick={() => setMode("sell")}
              className={`p-4 rounded-xl border text-left transition
              ${
                mode === "sell"
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-slate-800 hover:border-indigo-500"
              }`}
            >
              <Code2 className="text-indigo-400 mb-2" size={20} />

              <p className="font-medium">Sell Agents</p>

              <p className="text-sm text-gray-400">
                Monetize your AI
              </p>

            </button>

          </div>


          {/* NAME */}

          <div className="mb-5">

            <label className="text-sm text-gray-400">
              Name
            </label>

            <div className="relative mt-2">

              <User
                className="absolute left-4 top-3.5 text-gray-500"
                size={18}
              />

              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-[#020617] border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500"
              />

            </div>

          </div>


          {/* EMAIL */}

          <div className="mb-5">

            <label className="text-sm text-gray-400">
              Email
            </label>

            <div className="relative mt-2">

              <Mail
                className="absolute left-4 top-3.5 text-gray-500"
                size={18}
              />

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

              <Lock
                className="absolute left-4 top-3.5 text-gray-500"
                size={18}
              />

              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-[#020617] border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500"
              />

            </div>

          </div>


          {/* BUTTON */}

          <button
            className="w-full bg-gradient-to-r from-indigo-500 to-indigo-600
            hover:from-indigo-600 hover:to-indigo-700
            py-3 rounded-xl font-medium transition"
          >
            Create Account
          </button>

        </div>

      </div>

    </div>
  );
}