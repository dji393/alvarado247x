import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    revenue: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to <span className="text-blue-400">Start the Conversation?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Take the first step towards maximizing the value of your home services business. 
            All consultations are strictly confidential.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-black/40 p-8 rounded-xl border border-blue-900/20 mb-8">
              <h3 className="text-2xl font-semibold text-white mb-6">Get in Touch</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <Phone className="text-blue-400 mt-1" size={24} />
                  <div>
                    <div className="text-white font-semibold">Phone</div>
                    <div className="text-gray-300">(224) 742-9671</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="text-blue-400 mt-1" size={24} />
                  <div>
                    <div className="text-white font-semibold">Email</div>
                    <div className="text-gray-300">admin@alvarado247.com</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="text-blue-400 mt-1" size={24} />
                  <div>
                    <div className="text-white font-semibold">Office</div>
                    <div className="text-gray-300">Harrisburg, PA<br />Serving Nationwide</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="text-blue-400 mt-1" size={24} />
                  <div>
                    <div className="text-white font-semibold">Business Hours</div>
                    <div className="text-gray-300">Monday - Friday: 8:00 AM - 6:00 PM EST<br />Available 24/7 for urgent matters</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600/10 to-black/40 p-8 rounded-xl border border-blue-500/20">
              <h4 className="text-xl font-semibold text-white mb-4">Why Sell Now?</h4>
              <div className="w-full h-64 bg-gradient-to-br from-blue-600/20 to-black/40 rounded-xl flex items-center justify-center border border-blue-500/30">
                <div className="text-white text-center space-y-6">
                  <div>
                    <div className="text-3xl mb-2">🔥</div>
                    <p className="text-lg font-semibold">High Buyer Demand</p>
                  </div>
                  <div>
                    <div className="text-3xl mb-2">🏦</div>
                    <p className="text-lg font-semibold">Higher Financing Options</p>
                    <p className="text-sm text-gray-300">Saves Money on Taxes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/40 p-8 rounded-xl border border-blue-900/20">
            <h3 className="text-2xl font-semibold text-white mb-6">Request Confidential Consultation</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Annual Revenue Range</label>
                <select
                  name="revenue"
                  value={formData.revenue}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="">Select Range</option>
                  <option value="under-500k">Under $500K</option>
                  <option value="500k-1m">$500K - $1M</option>
                  <option value="1m-2m">$1M - $2M</option>
                  <option value="2m-5m">$2M - $5M</option>
                  <option value="over-5m">Over $5M</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none resize-none"
                  placeholder="Tell us about your business and what you're looking for…"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition-colors"
              >
                Request Confidential Consultation
              </button>

              <p className="text-sm text-gray-400 text-center">
                All information submitted is kept strictly confidential and will only be used to provide you with acquisition information.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;