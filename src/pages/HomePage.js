import React from 'react';

const HomePage = ({ navigateTo }) => (
  <div className="relative w-full overflow-hidden" style={{ height: '967px' }}>
    {/* Video Background */}
    <video
      className="video-background"
      autoPlay
      loop
      muted
      playsInline
    >
      <source src="./images/Copy%20of%20Copy%20of%20website%20design%202%20-%20Desktop%20Mockup.mp4" type="video/mp4" />
      {/* Fallback image if video doesn't load */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("./images/5f90806caa50bc4932642506146560a8d17de8d2.jpg")` }}></div>
    </video>
    
    {/* Dark overlay */}
    <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>
    
    {/* Content positioned like your mockup - Clickable buttons */}
    <div className="absolute w-full flex justify-between items-center z-20 px-20 lg:px-40" style={{top: '643.14px'}}>
      <button 
        onClick={() => navigateTo('couples')}
        className="text-white heading-font hover:text-pink-200 transition-colors cursor-pointer" 
        style={{ fontWeight: 300, fontSize: '40px' }}
      >
        Couples
      </button>
      <button 
        onClick={() => navigateTo('planner')}
        className="text-white heading-font hover:text-pink-200 transition-colors cursor-pointer" 
        style={{ fontWeight: 300, fontSize: '40px' }}
      >
        Planner
      </button>
    </div>
  </div>
);

export default HomePage;