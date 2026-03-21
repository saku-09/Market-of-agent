import { ArrowLeft, Upload, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function DeployAgent() {
    const navigate = useNavigate(); 
  return (
    <div className="min-h-screen bg-[#020617] text-white px-4 sm:px-6 md:px-10 py-10">

            
    <button
  onClick={() => navigate("/dashboard")}
  className="flex items-center gap-2 text-gray-400 mb-6 hover:text-white"
>
  <ArrowLeft size={18} />
  Back
</button>

      {/* TITLE */}

      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold">Deploy New Agent</h1>
        <p className="text-gray-400 mt-2">
          Configure your agent and publish it to the marketplace.
        </p>

        {/* CARD 1 - AGENT INFO */}

        <div className="mt-8 border border-slate-800 rounded-xl p-6 space-y-6">

          <h2 className="font-semibold text-lg">Agent Information</h2>

          {/* NAME */}

          <div>
            <label className="text-sm text-gray-400">Agent Name</label>
            <input
              type="text"
              placeholder="e.g. CodePilot"
              className="w-full mt-2 bg-transparent border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* SHORT DESC */}

          <div>
            <label className="text-sm text-gray-400">
              Short Description
            </label>
            <input
              type="text"
              placeholder="One-liner about your agent"
              className="w-full mt-2 bg-transparent border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* LONG DESC */}

          <div>
            <label className="text-sm text-gray-400">
              Detailed Description
            </label>
            <textarea
              rows="5"
              placeholder="Describe capabilities, architecture, use cases..."
              className="w-full mt-2 bg-transparent border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500"
            />
          </div>

        </div>

        {/* CARD 2 - MEDIA */}

        <div className="mt-8 border border-slate-800 rounded-xl p-6">

          <h2 className="font-semibold text-lg mb-4">Media</h2>

          <div className="border-2 border-dashed border-slate-700 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:border-indigo-500 transition">

            <Upload className="text-gray-400 mb-3" />

            <p className="text-gray-300">
              Drop images or demo video here
            </p>

            <p className="text-gray-500 text-sm mt-1">
              PNG, JPG, MP4 up to 50MB
            </p>

          </div>

        </div>

        {/* CARD 3 - PRICING */}

        <div className="mt-8 border border-slate-800 rounded-xl p-6">

          <div className="flex items-center justify-between mb-6">

            <h2 className="font-semibold text-lg">Pricing Plans</h2>

            <button className="text-indigo-400 flex items-center gap-2 hover:text-indigo-300">
              <Plus size={16} />
              Add Plan
            </button>

          </div>

          {/* PLAN */}

          <div className="border border-slate-800 rounded-xl p-4 space-y-4">

            <p className="text-gray-400 text-sm">Plan 1</p>

            <div className="grid md:grid-cols-3 gap-4">

              <input
                placeholder="Basic"
                className="bg-transparent border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500"
              />

              <input
                placeholder="0.15"
                className="bg-transparent border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500"
              />

              <input
                placeholder="10"
                className="bg-transparent border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500"
              />

            </div>

            <input
              placeholder="Standard responses, Email support"
              className="w-full bg-transparent border border-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500"
            />

          </div>

        </div>

        {/* SUBMIT BUTTON */}

        <button className="mt-10 w-full bg-indigo-600 hover:bg-indigo-500 transition px-6 py-4 rounded-xl font-semibold text-lg">
          Publish Agent
        </button>

      </div>

    </div>
  );
}