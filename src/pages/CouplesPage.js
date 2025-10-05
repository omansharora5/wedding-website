import React from 'react';

const CouplesPage = ({ navigateTo }) => (
  <div className="relative w-full h-screen flex items-center justify-center text-white">
    <div 
      className="absolute inset-0 bg-cover bg-center z-0" 
      style={{ backgroundImage: `url("./images/5f90806caa50bc4932642506146560a8d17de8d2.jpg")` }}
    ></div>
    <div className="absolute inset-0 bg-black bg-opacity-60 z-10"></div>
    <div className="relative z-20 text-center">
      <h1 className="text-6xl font-light heading-font mb-6">Coming Soon...</h1>
      <p className="text-xl font-light heading-font max-w-2xl mx-auto px-4">
        Revolutionary AI tools for couples to plan their perfect wedding together
      </p>
    </div>
  </div>
);

export default CouplesPage;