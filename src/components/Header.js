import React from 'react';

const Header = ({ navigateTo }) => (
  <header className="fixed z-40 w-full flex justify-center top-[40px] px-4 pointer-events-none">
    <div className="flex items-center justify-between rounded-[20px] p-2 pointer-events-auto"
         style={{
           width: '793px',
           height: '64px',
           background: 'linear-gradient(152.97deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%)',
           backdropFilter: 'blur(12.5px)',
           WebkitBackdropFilter: 'blur(12.5px)',
         }}>
      <nav className="flex items-center space-x-2">
        <button onClick={() => navigateTo('home')} className="text-white text-[14px] font-medium hover:text-pink-200 transition-colors px-3 py-2 rounded-lg">Home</button>
        <button onClick={() => navigateTo('couples')} className="text-white text-[14px] font-medium hover:text-pink-200 transition-colors px-3 py-2 rounded-lg">Couples</button>
        <button onClick={() => navigateTo('planner')} className="text-white text-[14px] font-medium hover:text-pink-200 transition-colors px-3 py-2 rounded-lg">Planner</button>
        <a href="#" className="text-white text-[14px] font-medium hover:text-pink-200 transition-colors px-3 py-2 rounded-lg">Features</a>
      </nav>
      <button
        onClick={() => navigateTo('signup')}
        className="text-black font-semibold rounded-[20px] hover:bg-opacity-90 transition-all duration-300"
        style={{
          fontSize: '16px',
          lineHeight: '24px',
          padding: '10px 16px',
          background: '#D0B1A4',
        }}>
        Sign Up
      </button>
    </div>
  </header>
);

export default Header;