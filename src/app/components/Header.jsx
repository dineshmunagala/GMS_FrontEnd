import React from 'react';

export default function Header() {
  return (
    <header className="absolute top-10 left-10 z-50">
      <div className="flex items-center gap-3">
        {/* Logo Icon */}
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            <path 
              d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" 
              fill="currentColor"
            />
          </svg>
        </div>
        
        {/* Logo Text */}
        <div className="flex flex-col">
          <span className="font-bold text-white tracking-tight">Mantha Tech</span>
          <span className="text-xs text-cyan-400 tracking-wide">Drive Smart. Manage Smarter.</span>
        </div>
      </div>
    </header>
  );
}