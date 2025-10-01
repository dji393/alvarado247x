import React from 'react';
import { ArrowRight, Building2, TrendingUp } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-900 flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white max-w-[90%] mx-auto lg:max-w-none lg:mx-0">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Acquiring
              <span className="text-blue-400 block">Home Services</span>
              Excellence
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              We specialize in strategic acquisitions of established home services companies across the United States. 
              Turn your decades of hard work into the legacy and financial freedom you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center group">
                Get Your Company Valued
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black px-8 py-4 rounded-lg font-semibold transition-colors">
                Learn More
              </button>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <img 
              src="/assets/Screenshot 2025-09-30 at 22.15.21.png" 
              alt="Professional plumbing services" 
              className="w-full h-96 object-cover rounded-xl border border-blue-500/30 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;