import React from 'react';
import PortfolioSection from '../components/PortfolioSection';

const PlannerPage = ({ navigateTo }) => (
  <>
    <div className="relative w-full overflow-hidden" style={{ height: '967px' }}>
      <div className="absolute inset-0 bg-cover bg-center z-0" style={{ backgroundImage: `url("./images/d714fc5837a623da64a91c4d16bf8b536efd032a.png")` }}>
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>
    </div>
    <div className="bg-black py-20 px-4 sm:px-10">
      <h2 className="text-center text-white mb-16 heading-font" style={{ fontSize: '72px', lineHeight: '90px', letterSpacing: '-2%' }}>
        Planner Tools
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Coming Soon Card */}
        <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
          <img src="./images/de195a1f26a9a18e16d05a175f4ac3d4249500ef.gif" alt="Wedding planning tool" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-4 text-center">
            <h3 className="text-3xl heading-font">Coming Soon</h3>
          </div>
        </div>
        
        {/* Pitch with AI - Working */}
        <div onClick={() => navigateTo('pitch')} className="cursor-pointer relative h-96 rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
          <img src="./images/bfa302dbac4c9e9113d911fd71b708038615327c.gif" alt="AI Pitch Tool" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-4 text-center">
            <h3 className="text-3xl heading-font">pitch with ai.</h3>
          </div>
        </div>
        
        {/* Coming Soon Card */}
        <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
          <img src="./images/6a00bfc3fb53e273ca2b75458091c9591cc934d4.gif" alt="Wedding couple tool" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-4 text-center">
            <h3 className="text-3xl heading-font">Coming Soon</h3>
          </div>
        </div>
      </div>
    </div>
    <PortfolioSection />
  </>
);

export default PlannerPage;