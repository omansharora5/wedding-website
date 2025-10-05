import React from 'react';

const SignupPage = ({ navigateTo }) => (
  <div className="relative w-full h-screen flex items-center justify-center text-white">
    <div 
      className="absolute inset-0 bg-cover bg-center z-0" 
      style={{ backgroundImage: `url("./images/5f90806caa50bc4932642506146560a8d17de8d2.jpg")` }}
    ></div>
    <div className="absolute inset-0 bg-black bg-opacity-60 z-10"></div>
    <div className="relative z-20 text-center max-w-md mx-auto px-4">
      <h1 className="text-5xl font-light heading-font mb-8">Join LoversAI</h1>
      <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8">
        <form className="space-y-6">
          <div>
            <input 
              type="text" 
              placeholder="Full Name" 
              className="w-full bg-white bg-opacity-20 text-white placeholder-gray-300 px-4 py-3 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>
          <div>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-white bg-opacity-20 text-white placeholder-gray-300 px-4 py-3 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-white bg-opacity-20 text-white placeholder-gray-300 px-4 py-3 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-[#D0B1A4] text-black font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors duration-300"
          >
            Create Account
          </button>
        </form>
        <p className="text-sm text-gray-300 mt-6">
          Already have an account? 
          <button 
            onClick={() => navigateTo('signin')} 
            className="text-pink-300 hover:text-pink-200 ml-1"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  </div>
);

export default SignupPage;