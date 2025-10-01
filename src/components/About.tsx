import React from 'react';
import { Target, Users, Award, Briefcase } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Why <span className="text-blue-400">Home Services Companies</span> Choose Us
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We understand the unique challenges and opportunities in the home services industry. 
            Our specialized approach ensures maximum value for your life's work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-black/40 p-8 rounded-xl border border-blue-900/20 hover:border-blue-500/40 transition-colors group">
            <Target className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" size={40} />
            <h3 className="text-xl font-semibold text-white mb-3">Industry Expertise</h3>
            <p className="text-gray-300">Deep understanding of home services operations, regulations, and market dynamics.</p>
          </div>

          <div className="bg-black/40 p-8 rounded-xl border border-blue-900/20 hover:border-blue-500/40 transition-colors group">
            <Users className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" size={40} />
            <h3 className="text-xl font-semibold text-white mb-3">Family-First Approach</h3>
            <p className="text-gray-300">We treat every acquisition as a family business transition, not just a transaction.</p>
          </div>

          <div className="bg-black/40 p-8 rounded-xl border border-blue-900/20 hover:border-blue-500/40 transition-colors group">
            <Award className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" size={40} />
            <h3 className="text-xl font-semibold text-white mb-3">Proven Track Record</h3>
            <p className="text-gray-300">Successfully completed 50+ acquisitions with satisfied sellers and retained employees.</p>
          </div>

          <div className="bg-black/40 p-8 rounded-xl border border-blue-900/20 hover:border-blue-500/40 transition-colors group">
            <Briefcase className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" size={40} />
            <h3 className="text-xl font-semibold text-white mb-3">Seamless Transition</h3>
            <p className="text-gray-300">Ensuring business continuity while maximizing value for all stakeholders.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600/10 to-black/40 rounded-2xl p-12 border border-blue-500/20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Ready to Explore Your Options?</h3>
              <p className="text-lg text-gray-300 mb-8">
                Whether you're planning for retirement, looking to cash out, or seeking the right partner 
                for growth, we're here to help you navigate the process with transparency and expertise.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
                Schedule a Confidential Consultation
              </button>
            </div>
            <div className="text-center">
              <img 
                src="/assets/Screenshot 2025-09-29 at 21.49.43.png" 
                alt="Confidential Consultation" 
                className="w-full h-64 object-cover rounded-xl border border-blue-500/30"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;