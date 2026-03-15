import { Twitter, Github, Bot } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-slate-800 mt-20">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">

        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Bot size={18} className="text-white" />
            </div>

            <span className="text-white font-semibold text-lg">
              AgentVault
            </span>
          </div>

          <p className="text-slate-400 leading-relaxed">
            Protocol-grade agent distribution.
            <br />
            Secured by Ethereum escrow.
          </p>

          <div className="flex gap-4 mt-4 text-slate-400">
            <Twitter className="hover:text-white cursor-pointer" size={20} />
            <Github className="hover:text-white cursor-pointer" size={20} />
          </div>
        </div>

        {/* Product */}
        <div>
          <h4 className="text-slate-300 font-semibold mb-4 tracking-wider">
            PRODUCT
          </h4>

          <ul className="space-y-3 text-slate-400">
            <li className="hover:text-white cursor-pointer">Marketplace</li>
            <li className="hover:text-white cursor-pointer">Docs</li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-slate-300 font-semibold mb-4 tracking-wider">
            COMPANY
          </h4>

          <ul className="space-y-3 text-slate-400">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-slate-300 font-semibold mb-4 tracking-wider">
            LEGAL
          </h4>

          <ul className="space-y-3 text-slate-400">
            <li className="hover:text-white cursor-pointer">Privacy</li>
            <li className="hover:text-white cursor-pointer">Terms</li>
            <li className="hover:text-white cursor-pointer">Security</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800 py-6 text-center text-slate-500 text-sm">
        © 2026 AgentVault. All rights reserved.
      </div>
    </footer>
  );
}