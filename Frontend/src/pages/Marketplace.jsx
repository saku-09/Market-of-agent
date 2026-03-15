import { Search, Star } from "lucide-react";
import { useState } from "react";

export default function Marketplace() {

  const categories = [
    "All",
    "Development",
    "Data",
    "Legal",
    "Finance",
    "Marketing",
    "Security"
  ];

  const [active, setActive] = useState("All");

  const agents = [
    {
      name: "CodePilot",
      category: "Development",
      desc: "Autonomous code review and refactoring agent with deep understanding of software patterns.",
      rating: "4.9",
      author: "0xAlice",
      price: "0.45 ETH"
    },
    {
      name: "DataForge",
      category: "Data",
      desc: "Real-time data pipeline orchestration agent for enterprise ETL workflows.",
      rating: "4.7",
      author: "0xBob",
      price: "0.32 ETH"
    },
    {
      name: "LegalMind",
      category: "Legal",
      desc: "Contract analysis agent trained on 2M+ legal documents with clause extraction.",
      rating: "4.8",
      author: "0xCarol",
      price: "0.55 ETH"
    },
    {
      name: "MarketSense",
      category: "Finance",
      desc: "DeFi market analysis agent with on-chain sentiment tracking and alpha detection.",
      rating: "4.6",
      author: "0xDave",
      price: "0.28 ETH"
    },
    {
      name: "ContentGPT",
      category: "Marketing",
      desc: "SEO-optimized content generation agent with brand voice calibration.",
      rating: "4.5",
      author: "0xEve",
      price: "0.18 ETH"
    },
    {
      name: "SecurityBot",
      category: "Security",
      desc: "Smart contract audit agent with vulnerability detection and gas optimization.",
      rating: "4.9",
      author: "0xFrank",
      price: "0.65 ETH"
    }
  ];

  const filtered =
    active === "All"
      ? agents
      : agents.filter((agent) => agent.category === active);

  return (
    <div className="bg-[#020617] min-h-screen text-white">

      {/* HEADER */}

      <section className="max-w-7xl mx-auto px-6 pt-24">

        <h1 className="text-4xl font-bold">Marketplace</h1>

        <p className="text-gray-400 mt-2">
          Browse and execute autonomous agents.
        </p>

      </section>


      {/* SEARCH + FILTERS */}

      <section className="max-w-7xl mx-auto px-6 mt-8">

        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">

          {/* SEARCH */}

          <div className="relative flex-1">

            <Search
              className="absolute left-4 top-3.5 text-gray-500"
              size={18}
            />

            <input
              type="text"
              placeholder="Search agents..."
              className="w-full bg-[#020617] border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
            />

          </div>


          {/* CATEGORY BUTTONS */}

          <div className="flex flex-wrap gap-3">

            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 text-sm rounded-lg border transition
                ${
                  active === cat
                    ? "bg-indigo-600 border-indigo-600"
                    : "border-slate-800 hover:border-indigo-500"
                }`}
              >
                {cat}
              </button>
            ))}

          </div>

        </div>

      </section>


      {/* AGENTS GRID */}

      <section className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filtered.map((agent, index) => (
            <AgentCard key={index} {...agent} />
          ))}

        </div>

      </section>

    </div>
  );
}



/* AGENT CARD */

function AgentCard({ name, category, desc, rating, author, price }) {

  return (
    <div className="border border-slate-800 rounded-xl p-6 bg-[#020617]
    hover:border-indigo-500 hover:shadow-[0_0_25px_rgba(99,102,241,0.25)]
    transition duration-300">


      {/* PREVIEW */}

      <div className="h-[150px] bg-slate-900 rounded-lg flex items-center justify-center mb-6">

        <div className="w-12 h-12 flex items-center justify-center
        rounded-lg bg-indigo-600/20 text-indigo-400 text-lg font-semibold">

          {name.charAt(0)}

        </div>

      </div>


      {/* TITLE + CATEGORY */}

      <div className="flex justify-between items-center mb-3">

        <h3 className="text-lg font-semibold">
          {name}
        </h3>

        <span className="text-xs border border-slate-700 px-3 py-1 rounded-full text-gray-300">
          {category}
        </span>

      </div>


      {/* DESCRIPTION */}

      <p className="text-gray-400 text-sm leading-relaxed mb-6">
        {desc}
      </p>


      {/* FOOTER */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3 text-sm">

          <span className="flex items-center gap-1 text-yellow-400">
            <Star size={14} />
            {rating}
          </span>

          <span className="text-gray-400">
            by {author}
          </span>

        </div>

        <span className="text-lg font-semibold tracking-wide">
          {price}
        </span>

      </div>

    </div>
  );
}