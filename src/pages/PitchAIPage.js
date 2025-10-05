import React from 'react';

const PitchAIPage = ({ navigateTo }) => (
  <>
    {/* Hero Section */}
    <div className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: `url("./images/6631bc15cc3787418f9dfea9c2986e0ab81eb0bf.png")` }}
      ></div>
      <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>
    </div>

    {/* Image Retexturing Section */}
    <div className="bg-black py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-light text-white mb-12 heading-font text-left">
          Image Retexturing →
        </h2>
        <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-3xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Before</h3>
              <div className="rounded-2xl overflow-hidden">
                <img src="./images/e726b30dd7b490ce3ab98cd9d23a4ff9d217b3b2.jpg" alt="Before retexturing" className="w-full h-64 object-cover" />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">After</h3>
              <div className="rounded-2xl overflow-hidden">
                <img src="./images/e4c409dde963bd7dfbcbce2272f3c9c99d13a03e.png" alt="After retexturing" className="w-full h-64 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Image Angle Section */}
    <div className="bg-black py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-light text-white mb-12 heading-font text-left">
          Image Angle →
        </h2>
        <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-3xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="rounded-2xl overflow-hidden">
              <img src="./images/df45672823b1fd189aaefe96523fd29fbb62367f.png" alt="Angle view 1" className="w-full h-48 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src="./images/4edba74ff4c63b9ad276b749755b76eb766c54ab.png" alt="Angle view 2" className="w-full h-48 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src="./images/a3fe14107c02d04d0a25f4a83caf16eabf02e853.png" alt="Angle view 3" className="w-full h-48 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src="./images/f4a7b51f61a37dd8d9fe21bdfaba60d4f7aea787.png" alt="Angle view 4" className="w-full h-48 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src="./images/e0af1d28f24fd836f9147ddc1725935d23e02d07.png" alt="Angle view 5" className="w-full h-48 object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Image to Video Section */}
    <div className="bg-black py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-light text-white mb-12 heading-font text-left">
          Image to Video →
        </h2>
        <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-3xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Before</h3>
              <div className="rounded-2xl overflow-hidden">
                <img src="./images/c48fba3dc19716b5860fa1b6d771fc6fd42b3f01.png" alt="Video before" className="w-full h-64 object-cover" />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">After</h3>
              <div className="rounded-2xl overflow-hidden">
                <video
                  className="w-full h-64 object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src="./images/Copy%20of%20Copy%20of%20website%20design%202%20-%20Desktop%20Mockup_2.mp4" type="video/mp4" />
                  <img src="./images/c48fba3dc19716b5860fa1b6d771fc6fd42b3f01.png" alt="Video after" className="w-full h-64 object-cover" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Pricing Plans Section */}
    <div className="bg-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-light text-center mb-8 heading-font text-white">Choose Your Creative Plan</h2>
        <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">Unlock the full potential of AI-powered content creation with plans designed for every creator, from hobbyists to enterprises.</p>
        
        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Free Plan */}
          <div className="bg-gradient-to-b from-pink-100 to-rose-100 rounded-2xl p-6 text-gray-800 flex flex-col h-full">
            <h3 className="text-xl font-bold mb-2">Free Plan</h3>
            <div className="text-3xl font-bold mb-1">₹ 0</div>
            <div className="text-sm text-gray-600 mb-6">/month</div>
            <p className="text-sm text-gray-700 mb-6">Perfect for getting started with AI creativity.</p>
            
            <ul className="text-sm space-y-2 mb-8 flex-grow">
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Retexturizing</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Image upscaling</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Image views</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Standard quality output</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Community support</li>
            </ul>
            
            <button className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors mt-auto">
              Buy Now
            </button>
          </div>

          {/* Basic Plan */}
          <div className="bg-gradient-to-b from-pink-100 to-rose-100 rounded-2xl p-6 text-gray-800 flex flex-col h-full">
            <h3 className="text-xl font-bold mb-2">Basic Plan</h3>
            <div className="text-3xl font-bold mb-1">₹ 1,249</div>
            <div className="text-sm text-gray-600 mb-6">/month</div>
            <p className="text-sm text-gray-700 mb-6">Great for individual creators and small projects.</p>
            
            <ul className="text-sm space-y-2 mb-8 flex-grow">
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> RetexturCredits per month: 1,300/img</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Number of images: 130</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Storage: 5GB</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Retexturing</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Image views</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Image to video Conversion</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Generative image and video editing</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> High quality output</li>
            </ul>
            
            <button className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors mt-auto">
              Buy Now
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-gradient-to-b from-pink-100 to-rose-100 rounded-2xl p-6 text-gray-800 flex flex-col h-full">
            <h3 className="text-xl font-bold mb-2">Premium Plan</h3>
            <div className="text-3xl font-bold mb-1">₹ 4,349</div>
            <div className="text-sm text-gray-600 mb-6">/month</div>
            <p className="text-sm text-gray-700 mb-6">Unlock full creative potential and advanced tools.</p>
            
            <ul className="text-sm space-y-2 mb-8 flex-grow">
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Credits per month: 6,500</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Number of images: 650</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Storage: 15GB</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Retexturing</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Image views</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Image to video Conversion</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Generative image and video editing</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> 4D quality output</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Priority email support</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Community support</li>
            </ul>
            
            <button className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors mt-auto">
              Buy Now
            </button>
          </div>

          {/* Enterprise */}
          <div className="bg-gradient-to-b from-pink-100 to-rose-100 rounded-2xl p-6 text-gray-800 flex flex-col h-full">
            <h3 className="text-xl font-bold mb-2">Enterprise</h3>
            <div className="text-3xl font-bold mb-1">Customisable</div>
            <div className="text-sm text-gray-600 mb-6"></div>
            <p className="text-sm text-gray-700 mb-6">Unlock full creative potential and advanced tools.</p>
            
            <ul className="text-sm space-y-2 mb-8 flex-grow">
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Unlimited conversions</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Unlimited quality output</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Retexturing</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Image views</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Image to video Conversion</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Advanced security features</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Priority support</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✔️</span> Generative image and video editing</li>
            </ul>
            
            <button className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors mt-auto">
              Buy Now
            </button>
          </div>
        </div>

        {/* Top-Up Pricing Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="text-3xl font-light text-center mb-8 heading-font text-white">Top-Up Pricing</h3>
          <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-8">
            <div className="grid grid-cols-3 gap-4 text-gray-800">
              <div className="text-center font-semibold">Current Plan</div>
              <div className="text-center font-semibold">Number of Credits</div>
              <div className="text-center font-semibold">Price per Credit</div>
            </div>
            <hr className="my-4 border-gray-300" />
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-gray-700">
                <div className="text-center">Free</div>
                <div className="text-center">10</div>
                <div className="text-center">₹17.00</div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-gray-700">
                <div className="text-center">Basic</div>
                <div className="text-center">10</div>
                <div className="text-center">₹13.60</div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-gray-700">
                <div className="text-center">Premium</div>
                <div className="text-center">10</div>
                <div className="text-center">₹8.50</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Comparison Table */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-black border border-gray-600 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-5 gap-0">
              {/* Header row */}
              <div className="bg-gray-800 p-4 text-white font-semibold">Features</div>
              <div className="bg-gray-800 p-4 text-white font-semibold text-center">Free</div>
              <div className="bg-gray-800 p-4 text-white font-semibold text-center">Basic</div>
              <div className="bg-gray-800 p-4 text-white font-semibold text-center">Premium</div>
              <div className="bg-gray-800 p-4 text-white font-semibold text-center">Enterprise</div>
              
              {/* Feature rows */}
              {[
                ["Image Retexturing", "✔️", "✔️", "✔️", "✔️"],
                ["Image Views", "✔️", "✔️", "✔️", "✔️"],
                ["Image to Video Conversions", "—", "✔️", "✔️", "✔️"],
                ["Generative Image and video Editing", "—", "✔️", "✔️", "✔️"],
                ["Standard Quality Output", "✔️", "—", "—", "—"],
                ["High Quality Output", "—", "✔️", "—", "—"],
                ["HD Quality Output", "—", "—", "✔️", "✔️"],
                ["Community Support", "✔️", "✔️", "✔️", "—"],
                ["Priority Email Support", "—", "—", "✔️", "✔️"],
                ["Custom AI Models", "—", "—", "—", "✔️"]
              ].map((row, index) => (
                <React.Fragment key={index}>
                  <div className="p-4 border-t border-gray-600 text-white">{row[0]}</div>
                  {row.slice(1).map((cell, cellIndex) => (
                    <div key={cellIndex} className="p-4 border-t border-gray-600 text-center">
                      {cell === "✔️" ? (
                        <span className="text-green-500 text-xl">✔️</span>
                      ) : (
                        <span className="text-red-500 text-xl">—</span>
                      )}
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default PitchAIPage;