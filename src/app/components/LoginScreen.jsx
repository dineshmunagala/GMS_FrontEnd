import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function LoginScreen({ onSwitchToSignup, onLogin, prefilledUsername = '', prefilledPassword = '', prefilledRole = 'superadmin' }) {
  const [formData, setFormData] = useState({
    username: prefilledUsername,
    password: prefilledPassword,
    rememberMe: false
  });

  // Update form data when prefilled values change (e.g., coming from signup)
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      username: prefilledUsername,
      password: prefilledPassword
    }));
  }, [prefilledUsername, prefilledPassword, prefilledRole]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login submitted:', formData);
    // Pass the prefilled role to the parent component (from signup data)
    if (onLogin) {
      onLogin(prefilledRole);
    }
  };

  return (
    <div className="min-h-screen w-full bg-black text-white relative overflow-hidden">
      <Header />
      
      <div className="grid grid-cols-12 min-h-screen">
        {/* LEFT SECTION - Branding & CTA */}
        <div className="col-span-6 bg-black flex items-center relative z-10 pt-24 pb-[92px]">
          <div className="max-w-[520px] pl-[110px] pr-8 w-full">
            {/* Small Label */}
            <div className="text-xs tracking-[0.2em] text-gray-400 uppercase">
              GARAGE MANAGEMENT PLATFORM
            </div>
            
            {/* Main Headline */}
            <div className="mt-8">
              <h1 className="text-5xl font-bold leading-[1.1]">
                POWERING GARAGES
              </h1>
              <h1 className="text-5xl font-bold leading-[1.1] mt-2">
                <span className="inline-block relative pb-3">
                  AROUND THE WORLD.
                  <span className="absolute bottom-0 left-0 w-full h-1.5 bg-[#C5FF4D]"></span>
                </span>
              </h1>
            </div>
            
            {/* CTA Section */}
            <div className="mt-14">
              <p className="text-gray-400 mb-6">Don't have an account?</p>
              <button 
                onClick={onSwitchToSignup}
                className="text-white font-medium flex items-center gap-2 group hover:gap-3 transition-all"
              >
                Create account 
                <span className="text-[#C5FF4D]">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION - Login Form */}
        <div className="col-span-6 relative flex items-center justify-center px-[90px]">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1759580827787-2eed5f9eb87c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBnYXJhZ2UlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NjU4ODQ2NDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Luxury garage workshop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          {/* Login Card */}
          <div className="relative z-10 w-full max-w-[520px] bg-white rounded-[32px] shadow-2xl">
            <div className="px-9 py-10">
              <h2 className="text-2xl font-bold text-black mb-7">
                Login to your account
              </h2>

              <form onSubmit={handleSubmit}>
                {/* Username Field */}
                <div className="mb-6">
                  <label htmlFor="username" className="block text-xs font-medium text-[#111111] mb-2">
                    USERNAME
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    placeholder="Enter your username"
                    className="w-full px-3 py-3 text-sm bg-[#F4F4F4] border border-[#E5E7EB] rounded-lg text-black placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>

                {/* Password Field */}
                <div className="mb-6">
                  <label htmlFor="password" className="block text-xs font-medium text-[#111111] mb-2">
                    PASSWORD
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="Enter your password"
                    className="w-full px-3 py-3 text-sm bg-[#F4F4F4] border border-[#E5E7EB] rounded-lg text-black placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between mb-7">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.rememberMe}
                      onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                      className="w-4 h-4 rounded border-gray-300 text-black focus:ring-[#C5FF4D]"
                    />
                    <span className="text-xs text-gray-700">Remember me</span>
                  </label>
                  <a href="#" className="text-xs text-black hover:underline">
                    Forgot password?
                  </a>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full bg-black text-white py-3.5 rounded-xl font-semibold hover:bg-gray-900 transition-colors text-sm"
                >
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}