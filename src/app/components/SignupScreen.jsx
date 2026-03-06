import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function SignupScreen({ onSwitchToLogin, onSignup }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: '',
    agreeToTerms: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    // Validate role selection
    if (!formData.role) {
      alert('Please select your role');
      return;
    }
    
    // Validate terms acceptance
    if (!formData.agreeToTerms) {
      alert('Please accept the Terms & Conditions');
      return;
    }
    
    console.log('Signup submitted:', formData);
    // Pass the signup data to parent (including username, password, and role)
    if (onSignup) {
      onSignup({
        username: formData.username,
        password: formData.password,
        role: formData.role
      });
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
                CREATE YOUR
              </h1>
              <h1 className="text-5xl font-bold leading-[1.1] mt-2">
                <span className="inline-block relative pb-3">
                  GARAGEOS ACCOUNT.
                  <span className="absolute bottom-0 left-0 w-full h-1.5 bg-[#C5FF4D]"></span>
                </span>
              </h1>
            </div>
            
            {/* CTA Section */}
            <div className="mt-14">
              <p className="text-gray-400 mb-6">Already have an account?</p>
              <button 
                onClick={onSwitchToLogin}
                className="text-white font-medium flex items-center gap-2 group hover:gap-3 transition-all"
              >
                Login 
                <span className="text-[#C5FF4D]">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION - Signup Form */}
        <div className="col-span-6 relative flex items-center justify-center px-[90px] py-20">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1764743259058-a27178710a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhdXRvbW90aXZlJTIwc2VydmljZXxlbnwxfHx8fDE3NjU5NTMyMDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Modern automotive service"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          {/* Signup Card */}
          <div className="relative z-10 w-full max-w-[540px] bg-white rounded-[32px] shadow-2xl max-h-[calc(100vh-120px)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
            <div className="px-9 py-10">
              <h2 className="text-2xl font-bold text-black mb-7">
                Create your account
              </h2>

              <form onSubmit={handleSubmit}>
                {/* Full Name Field */}
                <div className="mb-[22px]">
                  <label htmlFor="fullName" className="block text-xs font-medium text-[#111111] mb-2">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    placeholder="Enter your full name"
                    className="w-full px-3 py-3 text-sm bg-[#F4F4F4] border border-[#E5E7EB] rounded-lg text-black placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>

                {/* Email Field */}
                <div className="mb-[22px]">
                  <label htmlFor="email" className="block text-xs font-medium text-[#111111] mb-2">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="Enter your email"
                    className="w-full px-3 py-3 text-sm bg-[#F4F4F4] border border-[#E5E7EB] rounded-lg text-black placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>

                {/* Username Field */}
                <div className="mb-[22px]">
                  <label htmlFor="username" className="block text-xs font-medium text-[#111111] mb-2">
                    USERNAME
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    placeholder="Choose a username"
                    className="w-full px-3 py-3 text-sm bg-[#F4F4F4] border border-[#E5E7EB] rounded-lg text-black placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>

                {/* Password Field */}
                <div className="mb-[22px]">
                  <label htmlFor="password" className="block text-xs font-medium text-[#111111] mb-2">
                    PASSWORD
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="Create a password"
                    className="w-full px-3 py-3 text-sm bg-[#F4F4F4] border border-[#E5E7EB] rounded-lg text-black placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>

                {/* Confirm Password Field */}
                <div className="mb-[22px]">
                  <label htmlFor="confirmPassword" className="block text-xs font-medium text-[#111111] mb-2">
                    CONFIRM PASSWORD
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    placeholder="Confirm your password"
                    className="w-full px-3 py-3 text-sm bg-[#F4F4F4] border border-[#E5E7EB] rounded-lg text-black placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>

                {/* Role Dropdown */}
                <div className="mb-[22px]">
                  <label htmlFor="role" className="block text-xs font-medium text-[#111111] mb-2">
                    SELECT YOUR ROLE
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  >
                    <option value="" className="text-black">Select your role</option>
                    <option value="superadmin" className="text-black">Super Admin</option>
                    <option value="admin" className="text-black">Admin</option>
                    <option value="inventory-manager" className="text-black">Inventory Manager</option>
                    <option value="hr-manager" className="text-black">HR Manager</option>
                    <option value="service-advisor" className="text-black">Service Advisor</option>
                    <option value="mechanic" className="text-black">Mechanic</option>
                  </select>
                </div>

                {/* Terms & Conditions */}
                <div className="mb-7">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.agreeToTerms}
                      onChange={(e) => setFormData({...formData, agreeToTerms: e.target.checked})}
                      className="w-4 h-4 mt-1 rounded border-gray-300 text-black focus:ring-[#C5FF4D]"
                    />
                    <span className="text-xs text-gray-700">
                      I agree to the{' '}
                      <a href="#" className="text-black underline">Terms & Conditions</a>
                      {' '}and{' '}
                      <a href="#" className="text-black underline">Privacy Policy</a>
                    </span>
                  </label>
                </div>

                {/* Create Account Button */}
                <button
                  type="submit"
                  className="w-full bg-black text-white py-3.5 rounded-xl font-semibold hover:bg-gray-900 transition-colors text-sm"
                >
                  Create Account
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