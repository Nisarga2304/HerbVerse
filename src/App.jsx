import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import DiseaseList from "./pages/DiseaseList";
import PlantIdentifier from "./components/PlantIdentifier";
import About from "./pages/About";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import ChatbotButton from "./components/ChatbotButton";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-50">
      <Navbar />
      <div className="container mx-auto px-6 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diseases" element={<DiseaseList />} />
          <Route path="/identifier" element={<PlantIdentifier />} />
        
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
      <Footer />
      <ChatbotButton onClick={() => alert('AI chat coming soon — integrate a chat widget or API.')} />
    </div>
  );
}

export default App;
