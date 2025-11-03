import React from "react";
import { Link } from "react-router-dom";
import { Home, Camera, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 shadow-sm px-4">
      <nav className="mx-auto max-w-7xl py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img 
            src="/images/logo.jpg" 
            alt="HerbVerse" 
            className="w-8 h-8"
          />
          <span className="text-xl font-semibold text-[#2F855A]">
            HerbVerse
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6">
          <Link 
            to="/" 
            className="flex items-center gap-1.5 px-3 py-1.5 text-gray-700 hover:text-[#2F855A] transition-colors"
          >
            <Home size={18} />
            <span>Home</span>
          </Link>
          <Link 
            to="/identifier" 
            className="flex items-center gap-1.5 px-3 py-1.5 text-gray-700 hover:text-[#2F855A] transition-colors"
          >
            <Camera size={18} />
            <span>Identify</span>
          </Link>
          
          <Link
            to="/diseases" 
            className="flex items-center gap-1.5 px-3 py-1.5 text-gray-700 hover:text-[#2F855A] transition-colors"
          >
            <Search size={18} />
            <span>Remedies</span>
          </Link>
        </nav>
      </nav>
    </header>
  );
}

export default Navbar;
