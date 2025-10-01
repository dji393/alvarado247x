import React from 'react';
import { CheckCircle, DollarSign, FileText, Handshake, MessageCircle, Calculator, Search, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: MessageCircle,
      title: "Initial Consultation",
      description: "Confidential discussion of your goals and company details."
    },
    {
      icon: Calculator,
      title: "Valuation & Proposal",
      description: "Receive a fair market assessment and a tailored offer."
    },
    {
      icon: Search,
      title: "Due Diligence",
      description: "Transparent review ensuring accuracy, trust, and compliance."
    },
    {
      icon: Users,
      title: "Closing & Transition",
      description: "Smooth handoff with full financial and operational support."
    }
  ];

  const processSteps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Initial Consultation",
      description: "Confidential discussion of your goals and company details.",
      details: "We begin with a no-obligation conversation to understand your objectives, timeline, and business specifics."
    },
    {
      number: "02", 
      icon: Calculator,
      title: "Valuation & Proposal",
      description: "Receive a fair market assessment and a tailored offer.",
      details: "Our team conducts a comprehensive analysis to determine your company's true value and present a competitive offer."
    },
    {
      number: "03",
      icon: Search, 
      title: "Due Diligence",
      description: "Transparent review ensuring accuracy, trust, and compliance.",
      details: "Thorough examination of financials, operations, and legal matters with complete transparency throughout."
    },
    {
      number: "04",
      icon: Users,
      title: "Closing & Transition", 
      description: "Smooth handoff with full financial and operational support.",
      details: "We ensure seamless business continuity while providing comprehensive support through the entire transition."
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our <span className="text-blue-400">Acquisition Process</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A streamlined, transparent process designed to maximize value while minimizing disruption to your business operations.
          </p>
        </div>

        <div className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-gray-900/50 p-6 rounded-xl border border-blue-900/20 hover:border-blue-500/40 transition-all group hover:bg-gray-900/80 h-full">
                  <div className="text-center">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-500 transition-colors">
                        <step.icon className="text-white" size={24} />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-black text-sm font-bold">
                        {step.number}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-300 text-sm mb-3">{step.description}</p>
                    <p className="text-gray-400 text-xs leading-relaxed">{step.details}</p>
                  </div>
                </div>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-3 w-6 h-0.5 bg-blue-500/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-900/50 p-8 rounded-xl border border-blue-900/20">
            <h3 className="text-2xl font-semibold text-white mb-6">Additional Services</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600/10 p-3 rounded-lg">
                  <FileText className="text-blue-400" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Business Valuation</h4>
                  <p className="text-gray-300 text-sm">Comprehensive analysis of your home services company to determine fair market value and potential.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600/10 p-3 rounded-lg">
                  <DollarSign className="text-blue-400" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Financial Structuring</h4>
                  <p className="text-gray-300 text-sm">Flexible deal structures including cash, earnouts, and seller financing options.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900/50 p-8 rounded-xl border border-blue-900/20">
            <h3 className="text-2xl font-semibold text-white mb-6">Support Services</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600/10 p-3 rounded-lg">
                  <CheckCircle className="text-blue-400" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Compliance Review</h4>
                  <p className="text-gray-300 text-sm">Thorough review process ensuring transparency and protecting all parties involved.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600/10 p-3 rounded-lg">
                  <Handshake className="text-blue-400" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Closing Support</h4>
                  <p className="text-gray-300 text-sm">End-to-end support through legal, financial, and operational aspects of the transaction.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">What Makes Your Home Services Business Valuable?</h3>
          <p className="text-blue-100 text-lg mb-8 max-w-3xl mx-auto">
            Established customer base, recurring service contracts, skilled workforce, 
            quality equipment, and strong local reputation all contribute to your company's value.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white">10–15 Years</div>
              <div className="text-blue-200">Average Business Age</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">$2M – $10M</div>
              <div className="text-blue-200">Typical Revenue Range</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">30–90 Days</div>
              <div className="text-blue-200">Closing Timeline</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;