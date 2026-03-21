import { ArrowRight, Star, Search, Lock, Zap, Shield, Globe, Cpu } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#020617] text-white">

      {/* HERO SECTION */}

      <section className="max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">

        <div className="inline-block text-sm border border-indigo-500/40 text-indigo-400 px-4 py-1 rounded-full mb-6">
          v1.0.4 • Mainnet Live
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight text-gray-200">
          Buy and Sell
          <br />
          AI Agents with Trust.
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          The first decentralized marketplace for autonomous agents.
          Secured by Ethereum escrow, verified by cryptographic proof.
        </p>

        <div className="flex justify-center gap-4 mt-10 flex-wrap">
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-lg font-medium">
            Explore Agents
            <ArrowRight size={18} />
          </button>

          <button className="border border-slate-700 hover:border-indigo-500 px-6 py-3 rounded-lg">
            Sell Your Agent
          </button>
        </div>

      </section>

      {/* STATS SECTION */}

      <section className="border-t border-slate-800 border-b border-slate-800 py-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">

          <div>
            <h2 className="text-3xl font-bold">4,829</h2>
            <p className="text-gray-400 mt-2">Agents Active</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold">12.4k ETH</h2>
            <p className="text-gray-400 mt-2">In Escrow</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold">99.8%</h2>
            <p className="text-gray-400 mt-2">Uptime</p>
          </div>

        </div>
      </section>

      {/* FEATURED AGENTS */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex justify-between items-center mb-10 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl font-bold">Featured Agents</h2>
            <p className="text-gray-400 mt-2">
              Top-rated autonomous agents deployed on mainnet.
            </p>
          </div>

            <button
        onClick={() => navigate("/marketplace")}
        className="flex items-center gap-2 text-gray-400 hover:text-white"
      >
        View all <ArrowRight size={18} />
      </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <AgentCard
            name="CodePilot"
            category="Development"
            desc="Autonomous code review and refactoring agent with deep understanding of software patterns."
            rating="4.9"
            author="0xAlice"
            price="0.45 ETH"
          />

          <AgentCard
            name="DataForge"
            category="Data"
            desc="Real-time data pipeline orchestration agent for enterprise ETL workflows."
            rating="4.7"
            author="0xBob"
            price="0.32 ETH"
          />

          <AgentCard
            name="LegalMind"
            category="Legal"
            desc="Contract analysis agent trained on 2M+ legal documents with clause extraction."
            rating="4.8"
            author="0xCarol"
            price="0.55 ETH"
          />

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="border-t border-slate-800 py-20">

        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <p className="text-gray-400 mt-2">
            Three steps to trustless agent commerce.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

          <FeatureCard
            icon={<Search />}
            title="Discover Agents"
            desc="Browse powerful AI tools built by developers worldwide. Filter by category, rating, and price."
          />

          <FeatureCard
            icon={<Lock />}
            title="Secure Escrow"
            desc="Payments are locked safely using Ethereum smart contracts. No intermediaries, no trust required."
          />

          <FeatureCard
            icon={<Zap />}
            title="Test Before Release"
            desc="Run the agent in a sandboxed environment. Release payment only after satisfaction."
          />

        </div>

      </section>

      {/* TRUST SECTION */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="bg-[#020617] border border-slate-800 rounded-2xl p-10 md:p-14 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}

          <div>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Autonomous Intelligence.
              <br />
              Immutable Trust.
            </h2>

            <p className="text-gray-400 mt-6 max-w-xl">
              Every transaction is secured by Ethereum smart contracts.
              Funds are held in escrow until the buyer confirms satisfaction.
              Transparent, verifiable, and decentralized.
            </p>

            <ul className="mt-8 space-y-5">

              <li className="flex items-center gap-4">
                <div className="bg-green-500/10 p-3 rounded-lg">
                  <Shield className="text-green-400" size={18} />
                </div>
                <span>Ethereum escrow payments</span>
              </li>

              <li className="flex items-center gap-4">
                <div className="bg-green-500/10 p-3 rounded-lg">
                  <Globe className="text-green-400" size={18} />
                </div>
                <span>Transparent on-chain transactions</span>
              </li>

              <li className="flex items-center gap-4">
                <div className="bg-green-500/10 p-3 rounded-lg">
                  <Cpu className="text-green-400" size={18} />
                </div>
                <span>Cryptographic proof of agent quality</span>
              </li>

              <li className="flex items-center gap-4">
                <div className="bg-green-500/10 p-3 rounded-lg">
                  <Zap className="text-green-400" size={18} />
                </div>
                <span>Sandboxed agent testing</span>
              </li>

            </ul>

          </div>

          {/* ESCROW CARD */}

          <div className="bg-[#020617] border border-slate-800 rounded-xl p-8 w-full">

            <div className="flex justify-between items-start">

              <div>
                <div className="flex items-center gap-2 text-green-400">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  Escrow Status
                </div>

                <p className="text-xs text-gray-500 mt-1">LOCKED</p>
              </div>

              <div className="text-right">
                <p className="text-lg font-semibold">0.45 ETH</p>
                <p className="text-xs text-gray-500">TX: 0x4f2...a91</p>
              </div>

            </div>

            <div className="border-t border-slate-800 my-6"></div>

            <div className="flex justify-between text-sm text-gray-400">
              <p>Block #18,294,012</p>
              <p>Gas: 21,000</p>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}


/* AGENT CARD */

function AgentCard({ name, category, desc, rating, author, price }) {
  return (
    <div className="border border-slate-800 rounded-xl p-6 hover:border-indigo-500 transition">

      <div className="h-40 bg-slate-900 rounded-lg flex items-center justify-center mb-6">
        <div className="bg-indigo-600/30 text-indigo-400 px-4 py-2 rounded-lg">
          {name.charAt(0)}
        </div>
      </div>

      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-lg">{name}</h3>
        <span className="text-xs bg-slate-800 px-3 py-1 rounded-full">
          {category}
        </span>
      </div>

      <p className="text-gray-400 text-sm mb-4">{desc}</p>

      <div className="flex justify-between items-center text-sm">
        <span className="flex items-center gap-1 text-yellow-400">
          <Star size={14} /> {rating}
        </span>

        <span className="text-gray-400">by {author}</span>

        <span className="font-semibold">{price}</span>
      </div>

    </div>
  );
}


/* FEATURE CARD */

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="border border-slate-800 rounded-xl p-8 hover:border-indigo-500 transition">

      <div className="bg-indigo-600/20 w-12 h-12 flex items-center justify-center rounded-lg text-indigo-400 mb-6">
        {icon}
      </div>

      <h3 className="text-lg font-semibold mb-3">{title}</h3>

      <p className="text-gray-400 text-sm">{desc}</p>

    </div>
  );
}