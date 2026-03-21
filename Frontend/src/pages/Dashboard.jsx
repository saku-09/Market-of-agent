import {
  LayoutDashboard,
  Bot,
  Plus,
  BarChart3,
  Settings,
  TrendingUp,
  DollarSign,
  Clock,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom"; 

export default function Dashboard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex w-full">

      {/* SIDEBAR */}

        <aside
            className={`bg-[#020617] border-r border-slate-800 w-64 p-4 space-y-4
            ${open ? "block absolute z-50 h-full" : "hidden"} md:block`}
        >
           <SidebarItem icon={<LayoutDashboard />} text="Overview" active to="/dashboard" />
           <SidebarItem icon={<Bot />} text="My Agents" />
           <Link to="/deploy-agent" className="block">
           <div>
          <SidebarItem icon={<Plus />} text="Add Agent" />
         </div>
          </Link>
           <SidebarItem icon={<BarChart3 />} text="Sales" />
           <SidebarItem icon={<Settings />} text="Settings" />
        </aside>

      {/* MAIN CONTENT */}

      <main className="flex-1 p-6 md:p-10">

        {/* TOP SECTION */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-400 mt-1">
              Welcome back, 0xAlice
            </p>
          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            className="md:hidden bg-slate-800 p-2 rounded-lg w-fit"
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </button>

          {/* CTA */}

          <Link to="/deploy-agent">
        <button className="bg-indigo-600 px-5 py-3 rounded-lg flex items-center gap-2 w-fit">
            <Plus size={18} />
             Deploy Agent
        </button>
        </Link>

        </div>

        {/* STATS */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          <StatCard
            icon={<TrendingUp />}
            value="127"
            label="Total Sales"
            extra="+12%"
          />

          <StatCard
            icon={<Bot />}
            value="8"
            label="Active Agents"
            extra="+2"
          />

          <StatCard
            icon={<DollarSign />}
            value="14.2 ETH"
            label="Total Revenue"
            extra="+3.1 ETH"
          />

          <StatCard
            icon={<Clock />}
            value="2.8 ETH"
            label="Pending Escrow"
            extra="3 active"
          />

        </div>

        {/* TRANSACTIONS */}

        <div className="mt-10 border border-slate-800 rounded-xl overflow-hidden">

          <div className="p-5 border-b border-slate-800 font-medium">
            Recent Transactions
          </div>

          <Transaction
            name="CodePilot"
            buyer="0xDave"
            amount="0.45 ETH"
            status="Released"
            statusColor="text-green-400"
          />

          <Transaction
            name="DataForge"
            buyer="0xEve"
            amount="0.32 ETH"
            status="In Escrow"
            statusColor="text-yellow-400"
          />

          <Transaction
            name="CodePilot"
            buyer="0xFrank"
            amount="0.15 ETH"
            status="Released"
            statusColor="text-green-400"
          />

        </div>

      </main>

    </div>
  );
}

/* SIDEBAR ITEM */

function SidebarItem({ icon, text, active }) {
  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition
      ${
        active
          ? "bg-indigo-600/20 text-indigo-400"
          : "text-gray-400 hover:bg-slate-800"
      }`}
    >
      {icon}
      {text}
    </div>
  );
}

/* STAT CARD */

function StatCard({ icon, value, label, extra }) {
  return (
    <div className="border border-slate-800 rounded-xl p-6">

      <div className="flex justify-between text-green-400 text-sm">
        {icon}
        <span>{extra}</span>
      </div>

      <h2 className="text-2xl font-bold mt-4">{value}</h2>

      <p className="text-gray-400 text-sm mt-1">
        {label}
      </p>

    </div>
  );
}

/* TRANSACTION */

function Transaction({ name, buyer, amount, status, statusColor }) {
  return (
    <div className="flex items-center justify-between p-5 border-t border-slate-800">

      <div className="flex items-center gap-4">

        <div className="bg-indigo-600/20 p-3 rounded-lg">
          📦
        </div>

        <div>
          <p className="font-medium">{name}</p>
          <p className="text-gray-400 text-sm">
            Buyer: {buyer}
          </p>
        </div>

      </div>

      <div className="text-right">
        <p>{amount}</p>
        <p className={`text-sm ${statusColor}`}>
          {status}
        </p>
      </div>

    </div>
  );
}