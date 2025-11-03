import React from "react";
import { Twitter, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-12">
      <div className="mx-auto max-w-6xl px-4 py-6 rounded-t-2xl backdrop-blur-md bg-white/60 border border-white/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-green-900 font-semibold">© 2025 HerbVerse</div>
        <div className="flex items-center gap-3 text-green-700">
          <a href="#" aria-label="twitter" className="hover:text-green-900"><Twitter /></a>
          <a href="#" aria-label="instagram" className="hover:text-green-900"><Instagram /></a>
          <a href="mailto:hello@herbverse.example" aria-label="email" className="hover:text-green-900"><Mail /></a>
        </div>
      </div>
      <div className="text-center text-sm text-green-700 mt-3">Designed with care • Evidence-informed herbal guidance</div>
    </footer>
  );
};

export default Footer;
