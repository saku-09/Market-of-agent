import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import Login from "./pages/Login"
import GetStarted from "./pages/GetStarted";


function App() {
  return (
    <div className="bg-[#020617] min-h-screen text-white">

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/get-started" element={<GetStarted />} />
      </Routes>

      <Footer />

    </div>
  );
}

export default App;