'use client';

import { useState } from 'react';

export default function Navbar() {
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => {
    setIsToggled(!isToggled);
    const section = isToggled ? '#work' : '#info';
    const element = document.querySelector(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-red-700 backdrop-blur-md border-b border-zinc-800">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex justify-between items-center">

        {/* Logo/Name - Responsivo */}
        <div className="flex-shrink-0">
          <h1 className="text-white font-extrabold text-xs sm:text-sm lg:text-base font-semibold tracking-wide">
            Luiz Guilherme
          </h1>
          <p className="text-xs text-zinc-300 hidden sm:block">
            Personal Trainer
          </p>
        </div>

        {/* Central Navigation - Toggle Switch */}
        <div className="flex-1 flex justify-center mx-4 sm:mx-8">
          <div className="bg-zinc-900/70 backdrop-blur border border-zinc-800 rounded-full p-1 flex items-center gap-1">
            {/* Toggle Switch Button */}
            <button
              onClick={handleToggle}
              className={`relative mx-auto px-4 sm:px-6 py-2 rounded-full transition-all duration-300 text-xs sm:text-sm font-medium ${
                isToggled
                  ? 'bg-zinc-800 text-white'
                  : 'bg-zinc-800 text-white'
              }`}
              aria-label="Toggle navigation"
            >
              {/* Switch visual indicator */}
              <div className="flex items-center gap-3 min-w-fit">
                <span className={`transition-all duration-300 ${!isToggled ? 'font-bold text-white' : 'text-zinc-400'}`}>
                  Work
                </span>
                
                {/* Toggle Switch */}
                <div className={`relative w-10 h-6 bg-zinc-700 rounded-full transition-colors duration-300 ${isToggled ? 'bg-blue-600' : 'bg-zinc-600'}`}>
                  <div
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
                      isToggled ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </div>

                <span className={`transition-all duration-300 ${isToggled ? 'font-bold text-white' : 'text-zinc-400'}`}>
                  Planos
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* External Links - Responsivo */}
        <div className="hidden sm:flex text-xs sm:text-sm text-zinc-300 gap-4 sm:gap-6 flex-shrink-0">
          <a href="#" className="hover:text-white transition">
            Instagram ↗
          </a>
          <a href="#about" className="hover:text-white transition">
            Resume ↗
          </a>
        </div>

      </div>
    </header>
  );
}