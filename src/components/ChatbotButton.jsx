import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function ChatbotButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Ask AI"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-2xl shadow-xl backdrop-blur-md border border-white/30"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden md:inline">Ask AI</span>
    </button>
  );
}
