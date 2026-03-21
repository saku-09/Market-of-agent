import { ArrowLeft, Check } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function AgentDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // SAME DATA (can later move to API)
  const agents = [
    {
      id: "codepilot",
      name: "CodePilot",
      author: "0xAlice",
      rating: "4.9",
      category: "Development",
      desc: "Autonomous code review and refactoring agent with deep understanding of software patterns.",
    },
    {
      id: "dataforge",
      name: "DataForge",
      author: "0xBob",
      rating: "4.7",
      category: "Data",
      desc: "Real-time data pipeline orchestration agent for enterprise ETL workflows.",
    },
    {
      id: "legalmind",
      name: "LegalMind",
      author: "0xCarol",
      rating: "4.8",
      category: "Legal",
      desc: "Contract analysis agent trained on 2M+ legal documents with clause extraction.",
    },
    {
      id: "marketsense",
      name: "MarketSense",
      author: "0xDave",
      rating: "4.6",
      category: "Finance",
      desc: "DeFi market analysis agent with on-chain sentiment tracking.",
    },
    {
      id: "contentgpt",
      name: "ContentGPT",
      author: "0xEve",
      rating: "4.5",
      category: "Marketing",
      desc: "SEO-optimized content generation agent with brand voice calibration.",
    },
    {
      id: "securitybot",
      name: "SecurityBot",
      author: "0xFrank",
      rating: "4.9",
      category: "Security",
      desc: "Smart contract audit agent with vulnerability detection.",
    },
  ];

  // FIND CURRENT AGENT
  const agent = agents.find((a) => a.id === id);

  // SAFETY CHECK
  if (!agent) {
    return (
      <div className="text-white p-10">
        Agent not found
      </div>
    );
  }

  return (
    <div className="bg-[#020617] text-white min-h-screen px-4 md:px-10 py-8">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/marketplace")}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">

          {/* IMAGE */}
          <div className="border border-slate-800 rounded-xl h-60 flex items-center justify-center bg-[#0b1220]">
            <div className="bg-indigo-600/30 w-16 h-16 flex items-center justify-center rounded-xl text-2xl">
              {agent.name.charAt(0)}
            </div>
          </div>

          {/* TITLE */}
          <div>
            <h1 className="text-3xl font-bold">{agent.name}</h1>
            <p className="text-gray-400 mt-2">
              by {agent.author} • ⭐ {agent.rating} • {agent.category}
            </p>
          </div>

          {/* DESCRIPTION */}
          <div className="border border-slate-800 rounded-xl p-6">
            <h2 className="font-semibold mb-3">Description</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {agent.desc}
              <br /><br />
              This agent leverages state-of-the-art transformer architecture with reinforcement learning 
              from human feedback. It can process complex inputs, chain multi-step reasoning, and output structured data.
            </p>
          </div>

          {/* FEATURES */}
          <div className="border border-slate-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4">Features</h2>

            <div className="space-y-2 text-gray-400 text-sm">
              <Feature text="Multi-modal input processing" />
              <Feature text="Context-aware reasoning" />
              <Feature text="Structured JSON output" />
              <Feature text="Real-time streaming" />
              <Feature text="On-chain verification" />
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">

          <div className="border border-slate-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4">Select a Plan</h2>

            <Plan
              title="Basic"
              price="0.15 ETH"
              features={["Standard responses", "5 req/min", "Email support"]}
            />

            <Plan
              title="Pro"
              price="0.45 ETH"
              active
              features={[
                "Priority processing",
                "50 req/min",
                "API access",
                "Dedicated support",
              ]}
            />

            <Plan
              title="Enterprise"
              price="1.20 ETH"
              features={[
                "Custom fine-tuning",
                "Unlimited req",
                "SLA guarantee",
                "On-chain audit report",
              ]}
            />

            <button
                    onClick={() => navigate(`/agent/${id}/test`)}
                    className="w-full mt-4 border border-slate-700 py-3 rounded-lg hover:bg-slate-800"
                    >
                    ▶ Test Agent
</button>

            <button className="w-full mt-3 bg-indigo-600 hover:bg-indigo-500 py-3 rounded-lg font-medium">
              Execute Purchase — 0.45 ETH
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

/* FEATURE */
function Feature({ text }) {
  return (
    <div className="flex items-center gap-2">
      <Check size={16} className="text-green-400" />
      {text}
    </div>
  );
}

/* PLAN */
function Plan({ title, price, features, active }) {
  return (
    <div
      className={`border rounded-xl p-4 mb-4 ${
        active
          ? "border-indigo-500 bg-indigo-500/5"
          : "border-slate-800"
      }`}
    >
      <div className="flex justify-between mb-2">
        <p className="font-medium">{title}</p>
        <p className="text-sm">{price}</p>
      </div>

      <div className="space-y-1 text-sm text-gray-400">
        {features.map((f, i) => (
          <div key={i} className="flex items-center gap-2">
            <Check size={14} className="text-green-400" />
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}