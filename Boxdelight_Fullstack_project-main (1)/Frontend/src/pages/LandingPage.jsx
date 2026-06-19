import React from 'react';
import { useNavigate } from 'react-router-dom';
import { navLinks, stats } from '../data/mockData';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
  <img
    src="/src/assets/logo.png"
    alt="BoxDelight Logo"
    className="w-10 h-10"
  />

  <span className="text-4xl font-serif font-bold text-black">
    BoxDelight
  </span>
</div>
        
        <div className="hidden md:flex gap-10 text-gray-500 font-medium">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-orange-500 transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button className="font-bold text-gray-700 hover:text-orange-500 transition" onClick={() => navigate("/signin")}>Sign In</button>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-xl font-bold shadow-lg shadow-orange-200 transition-all active:scale-95" onClick={() => navigate("/signup")}>
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-12 pb-24 grid md:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-bold mb-8 shadow-sm">
            <span className="animate-pulse">✨</span> Curated just for you
          </div>
          
          <h1 className="text-6xl md:text-7xl font-serif font-bold leading-[1.1] mb-8 text-gray-900">
            Discover Joy, <br />
            <span className="text-orange-400">Delivered Monthly</span>
          </h1>
          
          <p className="text-gray-500 text-xl mb-12 max-w-lg leading-relaxed">
            Unlock a world of premium products curated by experts. From beauty to gourmet treats, find your perfect subscription box.
          </p>

          <div className="flex flex-wrap gap-4 mb-20">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 shadow-xl shadow-orange-100 transition-all hover:-translate-y-1" onClick={() => navigate("/signup")}>
              Start your journey <span>→</span>
            </button>
            <button className="border-2 border-gray-100 hover:border-gray-200 hover:bg-gray-50 px-10 py-5 rounded-2xl font-bold text-gray-700 transition-all" onClick={() => navigate("/products")}>
              Explore Boxes
            </button>
          </div>

          {/* Stats Section */}
          <div className="flex gap-16 border-t border-gray-100 pt-10">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-serif font-bold text-gray-900 flex items-center gap-1">
                  {stat.value}{stat.icon && <span className="text-orange-400 text-2xl">{stat.icon}</span>}
                </div>
                <div className="text-gray-400 font-medium text-sm mt-2 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image Holder */}
        <div className="relative group">
          <div className="rounded-[3rem] overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.15)] transform transition-transform duration-500 group-hover:scale-[1.02]">
            {/* IMPORTANT: Ensure your image is named 'hero-box.jpg' in src/assets/ */}
            <img 
              src="/src/assets/image_6e86c3.jpg" 
              alt="Pink Subscription Gift Box"
              className="w-full h-auto object-cover min-h-[500px]"
            />
          </div>
          {/* Floating Element */}
          <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl border border-gray-50 hidden lg:block animate-bounce-slow">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl">✓</div>
                <div>
                   <p className="font-bold text-gray-900">Quality Assured</p>
                   <p className="text-gray-400 text-sm">Expertly Curated</p>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
