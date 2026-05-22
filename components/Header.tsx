
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="p-6 border-b border-emerald-900/30 bg-black/40 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border-2 border-emerald-500 rounded-full flex items-center justify-center animate-pulse">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tighter text-emerald-500 uppercase">
              The Creature Circling Below
            </h1>
            <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-widest">
              Aerial Reconnaissance & Thermal Imaging System
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-emerald-600 text-[10px] font-bold">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
            REC: LIVE_FEED
          </div>
          <div className="px-2 py-1 border border-emerald-900/50 rounded bg-emerald-900/10">
            MODEL: GEMINI_2.5_FLASH_IMAGE
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
