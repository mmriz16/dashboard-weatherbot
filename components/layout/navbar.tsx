import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-transparent backdrop-blur-md border border-white/10">
      <div className="flex flex-col border-r border-white/10 p-4">
        <h1 className="text-xl font-bold text-[#64EF64] uppercase font-sans">
          Weatherbot
        </h1>
        <p className="text-xs uppercase text-white/50 font-mono">
          Polymarket Weather Trading
        </p>
      </div>
      <div className="flex items-center gap-7.5 p-4">
        <a href="#" className="text-base font-mono uppercase">
          Overview
        </a>
        <a
          href="#"
          className="text-base font-mono uppercase text-white/50 hover:text-white transition-colors duration-200"
        >
          Trade History
        </a>
        <a
          href="#"
          className="text-base font-mono uppercase text-white/50 hover:text-white transition-colors duration-200"
        >
          Self-Improvement
        </a>
        <a
          href="#"
          className="text-base font-mono uppercase text-white/50 hover:text-white transition-colors duration-200"
        >
          City Analysis
        </a>
      </div>
    </nav>
  );
}
