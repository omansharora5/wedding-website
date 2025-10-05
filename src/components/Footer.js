import React from 'react';

const Footer = () => {
  const footerLinks = {
    'Lovers AI': ['Couples', 'Planner', 'AI Tools', 'Subscriptions'],
    'Client Services': ['Contact', 'FAQ', 'Support Center'],
    'About Lovers AI': ['Our Story', 'Careers', 'Sustainability'],
    'Legal': ['Privacy Notice', 'Terms & Conditions', 'Cookies']
  };

  return (
    <footer className="relative text-gray-300 py-16 px-6 sm:px-12 md:px-24">
      {/* Background with blur */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url("./images/41797ea55f5ea26a01abc960ce12f945591b1e6f.png")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(0.5px)',
        }}
      ></div>
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      
      <div className="relative z-10 container mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side - Let's Work With Expert */}
          <div className="flex flex-col justify-between items-center md:items-start text-center md:text-left">
            <div>
              <h2 className="text-white mb-4 heading-font"
                  style={{ fontSize: '48px', lineHeight: '60px', letterSpacing: '-0.02em', fontWeight: 400 }}>
                Let's Work<br/>With Expert!
              </h2>
            </div>
            <div className="mt-8 md:mt-0">
              <div style={{ width: '268px', height: '220.14px' }}>
                <img src="./images/9081bc60b77dabe0761c6226186e1c13105d6c3f.png" alt="Lovers AI Logo" className="w-full h-full object-contain" />
              </div>
              <p className="text-sm text-gray-400 mt-4">&copy;2024 LoversAI. All rights reserved.</p>
            </div>
          </div>
          
          {/* Right Side - Newsletter and Links */}
          <div>
            {/* Newsletter Section */}
            <div className="mb-8">
              <h3 className="text-xl text-white font-semibold mb-4 heading-font">Join our newsletter</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-grow">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </span>
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full bg-[#333] text-white placeholder-gray-400 pl-10 pr-4 py-3 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
                <button className="bg-[#D0B1A4] text-black font-bold py-3 px-6 rounded-lg whitespace-nowrap hover:bg-opacity-90 transition-colors duration-300">
                  Book a Free Call
                </button>
              </div>
            </div>
            
            {/* Footer Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {Object.keys(footerLinks).map(title => (
                <div key={title}>
                  <h4 className="text-white font-bold mb-4 heading-font">{title}</h4>
                  <ul className="space-y-2">
                    {footerLinks[title].map(link => (
                      <li key={link}>
                        <a href="#" className="hover:text-white transition-colors duration-300 text-sm font-light">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;