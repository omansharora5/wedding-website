import React from 'react';

const portfolioImages = [
  "./images/792d40801c165b5a0c67302fed8ec0531fa59bee.jpg",
  "./images/c558078ba14f66053d363c51c3e9d6fb1f9b61ed.jpg",
  "./images/c558078ba14f66053d363c51c3e9d6fb1f9b61ed.jpg",
  "./images/ed95427fa142b1843789c35bfe23942b14ccc720.jpg",
  "./images/f994f525f0302c718d55aae706fb0bff4571876c.jpg",
  "./images/792d40801c165b5a0c67302fed8ec0531fa59bee.jpg"
];

const PortfolioSection = () => (
  <div className="bg-black py-20 text-center px-4">
    <h2 className="text-white heading-font" style={{ fontWeight: 400, fontSize: '72px', letterSpacing: '-0.02em', lineHeight: '1' }}>
      Portfolio
    </h2>
    <p className="text-white heading-font" style={{ fontWeight: 400, fontSize: '48px', letterSpacing: '-0.02em', marginTop: '8px' }}>
      ( See Who did it first ? )
    </p>
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-12">
      {portfolioImages.map((src, index) => (
        <div key={index} className="rounded-2xl overflow-hidden aspect-w-4 aspect-h-3">
          <img src={src} alt={`Portfolio image ${index + 1}`} className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  </div>
);

export default PortfolioSection;