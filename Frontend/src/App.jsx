import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import Login from "./pages/Login";
import GetStarted from "./pages/GetStarted";
import Dashboard from "./pages/Dashboard";
import DeployAgent from "./pages/DeployAgent"; // ✅ FIXED
import AgentDetail from "./pages/AgentDetail";
import TestAgent from "./pages/TestAgent";


function App() {
  return (
    <div className="bg-[#020617] min-h-screen text-white">

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/deploy-agent" element={<DeployAgent />} />
        <Route path="/agent/:id" element={<AgentDetail />} />
        <Route path="/agent/:id/test" element={<TestAgent />} />
      </Routes>

      <Footer />

    </div>
  );
}

export default App;