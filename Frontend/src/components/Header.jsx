import { useState } from "react";
import { Menu, X, Bot } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#020617] border-b border-slate-800 w-full">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Bot size={18} className="text-white" />
          </div>
          <span className="text-white font-semibold text-lg">
            AgentVault
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10 text-slate-300">
          <Link to="/marketplace" className="hover:text-white transition">
            Marketplace
          </Link>

          <Link to="/docs" className="hover:text-white transition">
            Docs
          </Link>

          <Link to="/pricing" className="hover:text-white transition">
            Pricing
          </Link>
        </nav>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/login"
            className="text-slate-300 hover:text-white transition"
          >
            Log in
          </Link>

          <Link
            to="/get-started"
            className="bg-indigo-600 hover:bg-indigo-500 transition text-white px-5 py-2 rounded-lg font-medium"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#020617] border-t border-slate-800 px-6 pb-6">
          <div className="flex flex-col gap-4 text-slate-300 mt-4">

            <Link to="/marketplace">Marketplace</Link>
            <Link to="/docs">Docs</Link>
            <Link to="/pricing">Pricing</Link>

            <hr className="border-slate-800" />

            <Link to="/login">Log in</Link>

            <Link
              to="/signup"
              className="bg-indigo-600 text-center text-white py-2 rounded-lg"
            >
              Get Started
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}