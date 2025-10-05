import React from 'react';

const SignInPage = ({ navigateTo }) => (
  <div className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden">
    {/* Background Image */}
    <div 
      className="absolute inset-0 bg-cover bg-center z-0" 
      style={{ backgroundImage: `url("./images/6631bc15cc3787418f9dfea9c2986e0ab81eb0bf.png")` }}
    ></div>
    <div className="absolute inset-0 bg-black bg-opacity-60 z-10"></div>
    
    {/* Left side - Sign in form */}
    <div className="relative z-20 grid grid-cols-1 lg:grid-cols-2 w-full max-w-7xl mx-auto px-4">
      <div className="flex flex-col justify-center max-w-md mx-auto lg:mx-0">
        <h1 className="text-4xl font-light heading-font mb-2">Sign in</h1>
        <p className="text-gray-300 mb-8">Please login to continue to your account.</p>
        
        <form className="space-y-6">
          <div>
            <label className="block text-sm text-gray-300 mb-2">Email</label>
            <input 
              type="email" 
              placeholder="jonaskarmatkamal@gmail.com"
              className="w-full bg-white bg-opacity-10 text-white placeholder-gray-400 px-4 py-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Password</label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white bg-opacity-10 text-white placeholder-gray-400 px-4 py-3 pr-12 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                👁️
              </button>
            </div>
          </div>
          
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="keepLoggedIn" 
              className="w-4 h-4 text-pink-300 bg-transparent border-gray-600 rounded focus:ring-pink-300"
            />
            <label htmlFor="keepLoggedIn" className="ml-2 text-sm text-gray-300">
              Keep me logged in
            </label>
          </div>
          
          <button 
            type="submit"
            className="w-full bg-[#D0B1A4] text-black font-semibold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors duration-300"
          >
            Sign in
          </button>
        </form>
        
        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-600"></div>
          <span className="px-4 text-gray-400 text-sm">or</span>
          <div className="flex-1 border-t border-gray-600"></div>
        </div>
        
        <button className="w-full bg-white text-black font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center">
          <span className="mr-2">🔵</span>
          Sign in with Google
        </button>
        
        <p className="text-sm text-gray-300 mt-6 text-center">
          Need an account? 
          <button 
            onClick={() => navigateTo('signup')} 
            className="text-pink-300 hover:text-pink-200 ml-1 underline"
          >
            Create one
          </button>
        </p>
      </div>
      
      {/* Right side - Image (will be covered by background) */}
      <div className="hidden lg:block"></div>
    </div>
  </div>
);

export default SignInPage;