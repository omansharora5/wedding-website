import React from 'react';

const Logo = ({ className }) => (
  <div 
    className={`absolute z-50 ${className}`} 
    style={{ 
      width: '268px', 
      height: '220.14px', 
      left: '26px', 
      top: '0px',
    }}
  >
    <img src="./images/9081bc60b77dabe0761c6226186e1c13105d6c3f.png" alt="Lovers AI Logo" className="w-full h-full object-contain" />
  </div>
);

export default Logo;