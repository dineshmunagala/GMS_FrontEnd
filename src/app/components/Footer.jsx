import React from 'react';

export default function Footer() {
  return (
    <footer className="absolute bottom-0 left-0 w-full z-50 pb-[70px] px-[110px]">
      <div className="flex items-center gap-6 text-sm text-[#D1D5DB]">
        <div>
          © Mantha Tech 2025
        </div>
        <span>·</span>
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <span>·</span>
        <a href="#" className="hover:text-white transition-colors">Contact Support</a>
      </div>
    </footer>
  );
}